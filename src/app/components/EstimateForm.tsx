"use client";

import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

const INSTAGRAM_OPTION_GID = "1213363131795302";
const UTM_SOURCE_STORAGE_KEY = "utm_source";

const referralOptions = [
  ["1212483327157304", "Previous client"],
  ["1212884250991075", "Friend/neighbor"],
  ["1212483327157302", "Google"],
  ["1212483327157309", "YELP"],
  ["1213363131795302", "Instagram"],
  ["1212884250991072", "Nextdoor"],
  ["1212884250991073", "Houzz"],
  ["1212884250991074", "Facebook"],
  ["1212884250991076", "HS Convention center"],
  ["1212884250991077", "HS Expo"],
  ["1212483327157305", "Contacted US - Comm managers"],
  ["1212483327157306", "Contacted US - Comm Residents"],
  ["1212483327157307", "CAI - Comm"],
  ["1212483327157308", "OWCAM - Comm"],
  ["1212888118985266", "Other"],
].map(([value, label]) => <option key={value} value={value}>{label}</option>);

const projectTypes = ["Interior Painting", "Exterior Painting", "Carpentry", "Restoration", "Commercial", "HOA Services", "Other"];

export default function EstimateForm({
  embedded = false,
  variant,
}: {
  embedded?: boolean;
  variant?: "hoa";
}) {
  const isHoa = variant === "hoa";
  const isEmbedded = embedded || isHoa;
  const { executeRecaptcha } = useGoogleReCaptcha();

  const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"] as const;

  const [fileInputKey, setFileInputKey] = useState(Date.now());
  const [status, setStatus] = useState("");
  const [projectType, setProjectType] = useState("");
  const [community, setCommunity] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const submissionInProgress = useRef(false);
  const [isInstagramAttribution, setIsInstagramAttribution] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    overview: "",
    zipCode: "",
    promoCode: "",
    howDidYouFindUs: "",
    preferredDays: [] as string[],
    preferredTimeOfDay: "",
    schedulingNotes: "",
    subscribeToMailchimp: !isEmbedded,
    formType: "estimate",
    photos: [] as File[],
  });

  useEffect(() => {
    const storedSource = window.localStorage.getItem(UTM_SOURCE_STORAGE_KEY)?.trim().toLowerCase();
    const fromInstagram = storedSource === "instagram";
    setIsInstagramAttribution(fromInstagram);

    if (fromInstagram) {
      setFormData((prev) => ({
        ...prev,
        howDidYouFindUs: INSTAGRAM_OPTION_GID,
      }));
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type, checked, files } = e.target as HTMLInputElement;
    if (type === "file") {
      const selected = files ? Array.from(files).slice(0, 4) : [];
      setFormData((p) => ({ ...p, [name]: selected }));
    } else if (name === "preferredDays" && type === "checkbox") {
      setFormData((p) => {
        const current = p.preferredDays ?? [];
        return {
          ...p,
          preferredDays: checked
            ? Array.from(new Set([...current, value]))
            : current.filter((d) => d !== value),
        };
      });
    } else {
      const normalizedValue = name === "zipCode" ? value.replace(/\s+/g, "") : value;
      setFormData((p) => ({
        ...p,
        [name]: type === "checkbox" ? checked : normalizedValue,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submissionInProgress.current) return;
    if (!executeRecaptcha) {
      setStatus("The security check is still loading. Please try again.");
      return;
    }
    if (isEmbedded && !formData.overview.trim()) {
      setStatus("Enter a few details about your project.");
      return;
    }

    submissionInProgress.current = true;
    setSubmitting(true);
    setStatus("Sending your request…");
    try {
      const token = await executeRecaptcha("estimate_form");
      const recRes = await axios.post("/api/verifyRecaptcha", { gRecaptchaToken: token });
      if (!recRes.data?.success) {
        setStatus("The security check failed. Please try again.");
        return;
      }

      const { photos, subscribeToMailchimp, ...jsonPayload } = formData;
      if (isInstagramAttribution && !jsonPayload.howDidYouFindUs) {
        jsonPayload.howDidYouFindUs = INSTAGRAM_OPTION_GID;
      }
      if (isHoa) {
        const communityName = community.trim();
        const projectDetails = jsonPayload.overview.trim();
        jsonPayload.address = jsonPayload.address.trim();
        jsonPayload.overview = [
          "Project type: HOA Services",
          communityName ? `Community or property: ${communityName}` : "",
          projectDetails,
        ].filter(Boolean).join("\n\n");
      } else if (embedded && projectType) {
        jsonPayload.overview = `Project type: ${projectType}\n\n${jsonPayload.overview}`;
      }

      // 1️⃣ create Asana task
      const taskRes = await fetch("/api/createRequest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(jsonPayload),
      }).then((r) => r.json());

      if (!taskRes.taskId) throw new Error("task create failed");

      // 2️⃣ upload each photo
      for (const photo of photos) {
        const fd = new FormData();
        fd.append("photo", photo);
        await fetch(`/api/uploadPhoto?taskId=${taskRes.taskId}`, {
          method: "POST",
          body: fd,
        });
      }

      // 3️⃣ send confirmation email (small payload)
      const bodyText = `Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Address: ${formData.address}
Project Overview: ${jsonPayload.overview}
Promo Code: ${formData.promoCode || "None"}`;

      const emailFd = new FormData();
      emailFd.append("name", formData.name);
      emailFd.append("email", formData.email);
      emailFd.append("formType", formData.formType);
      emailFd.append("bodyText", bodyText);
      emailFd.append("asanaTaskId", taskRes.taskId);
      photos.forEach((p) => {
        if (p.size <= 2 * 1024 * 1024) emailFd.append("photos", p);
      });

      await fetch("/api/sendEmail", {
        method: "POST",
        body: emailFd,
      });

      // optional Mailchimp subscribe
      if (subscribeToMailchimp) {
        await fetch("/api/subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: formData.email,
            firstName: formData.name.split(" ")[0],
            lastName: formData.name.split(" ")[1] || "",
          }),
        });
      }

      setStatus("Request sent successfully!");
      setFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
        overview: "",
        promoCode: "",
        zipCode: "",
        howDidYouFindUs: isInstagramAttribution ? INSTAGRAM_OPTION_GID : "",
        preferredDays: [],
        preferredTimeOfDay: "",
        schedulingNotes: "",
        subscribeToMailchimp: !isEmbedded,
        formType: "estimate",
        photos: [],
      });
      setProjectType("");
      setCommunity("");
      setFileInputKey(Date.now());
    } catch {
      setStatus("We couldn’t submit your request. Please try again.");
    } finally {
      submissionInProgress.current = false;
      setSubmitting(false);
    }
  };

  if (isEmbedded) {
    const fieldClass = "w-full min-w-0 rounded-sm border border-[#687760] bg-[#faf8f3] px-3 py-2.5 text-base text-[#20231f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17352b]";
    const labelClass = "grid gap-1 text-sm font-medium text-[#17352b]";
    const headingId = isHoa ? "hoa-estimate-heading" : "home-estimate-heading";
    return (
      <form onSubmit={handleSubmit} aria-labelledby={headingId} className="space-y-3">
        {isHoa && (
          <p className="font-mono text-xs uppercase tracking-widest text-[#17352b]">Start with a site walkthrough</p>
        )}
        <h2 id={headingId} className="font-serif text-3xl leading-tight sm:text-4xl">
          {isHoa ? "Tell us about the property." : "Request an Estimate"}
        </h2>
        <p className="pb-1 text-sm leading-relaxed text-[#20231f] sm:text-base">
          {isHoa
            ? "We’ll follow up to schedule a walkthrough and discuss scope, timing, and board requirements."
            : "Tell us about your project. We’ll contact you to schedule a free, in-person estimate."}
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className={labelClass}>
            Name
            <input className={fieldClass} name="name" autoComplete="name" value={formData.name} onChange={handleChange} required />
          </label>
          <label className={labelClass}>
            Phone
            <input className={fieldClass} name="phone" type="tel" autoComplete="tel" value={formData.phone} onChange={handleChange} required />
          </label>
        </div>
        <label className={labelClass}>
          Email
          <input className={fieldClass} name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} required />
        </label>
        {isHoa && (
          <label className={labelClass}>
            Community or property (optional)
            <input className={fieldClass} name="community" value={community} onChange={(e) => setCommunity(e.target.value)} />
          </label>
        )}
        <div className="grid gap-3 sm:grid-cols-[2fr_1fr]">
          <label className={labelClass}>
            Property address (optional)
            <input className={fieldClass} name="address" autoComplete="street-address" value={formData.address} onChange={handleChange} />
          </label>
          <label className={labelClass}>
            ZIP code
            <input className={fieldClass} name="zipCode" autoComplete="postal-code" inputMode="numeric" pattern="[0-9]{5}(-[0-9]{4})?" title="Enter a five-digit ZIP code or ZIP+4." value={formData.zipCode} onChange={handleChange} required />
          </label>
        </div>
        {!isHoa && <label className={labelClass}>
          Project type (optional)
          <select className={fieldClass} name="projectType" value={projectType} onChange={(e) => setProjectType(e.target.value)}>
            <option value="">Select a project type</option>
            {projectTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        </label>}
        <label className={labelClass}>
          {isHoa ? "Project scope" : "Project details"}
          <textarea className={fieldClass} name="overview" rows={3} value={formData.overview} onChange={handleChange} required />
        </label>
        {!isInstagramAttribution && (
          <label className={labelClass}>
            How did you find us?
            <select className={fieldClass} name="howDidYouFindUs" value={formData.howDidYouFindUs} onChange={handleChange} required>
              <option value="" disabled>Select an option</option>
              {referralOptions}
            </select>
          </label>
        )}
        <button type="submit" disabled={submitting} className="w-full rounded-sm bg-[#17352b] px-4 py-3 font-semibold text-white hover:bg-[#23483b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17352b] disabled:opacity-60">
          {isHoa ? "Plan a walkthrough" : "Submit Estimate Request"}
        </button>
        <p role="status" className="empty:hidden text-sm text-[#20231f]">{status}</p>
      </form>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 bg-white p-10 rounded-lg shadow-2xl max-w-4xl mx-auto border border-gray-200 my-12"
    >
      <h2 className="text-4xl font-bold text-center text-green-900">
        Request an Estimate
      </h2>
      <p className="text-center text-gray-700 mb-6">
        Fill out the form below and we’ll reach out soon.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="p-4 border rounded-lg focus:ring-2 focus:ring-green-700 w-full"
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
          className="p-4 border rounded-lg focus:ring-2 focus:ring-green-700 w-full"
        />
      </div>

      <input
        type="tel"
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        required
        className="p-4 border rounded-lg focus:ring-2 focus:ring-green-700 w-full"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
        <div>
          <input
            type="text"
            name="address"
            placeholder="Project Address"
            value={formData.address}
            onChange={handleChange}
            autoComplete="street-address"
            aria-describedby="estimate-address-help"
            className="p-4 border rounded-lg focus:ring-2 focus:ring-green-700 w-full"
          />
          <p id="estimate-address-help" className="mt-2 text-xs text-gray-600">
            Used for scheduling/logistics only.
          </p>
        </div>
        <input
          type="text"
          name="zipCode"
          placeholder="Zip Code"
          value={formData.zipCode}
          onChange={handleChange}
          required
          inputMode="numeric"
          autoComplete="postal-code"
          pattern="[0-9]{5}(-[0-9]{4})?"
          title="Enter a 5-digit ZIP code (or ZIP+4)."
          className="p-4 border rounded-lg focus:ring-2 focus:ring-green-700 w-full self-start"
        />
      </div>

      <textarea
        name="overview"
        placeholder="Project Overview"
        value={formData.overview}
        onChange={handleChange}
        rows={4}
        required
        className="p-4 border rounded-lg focus:ring-2 focus:ring-green-700 w-full"
      />

      <fieldset className="space-y-4 border border-gray-200 rounded-lg p-6">
        <legend className="px-2 text-gray-700 font-medium">
          Scheduling Preferences (Optional)
        </legend>

        <div>
          <p className="text-sm text-gray-600 mb-2">Preferred days</p>
          <div className="grid grid-cols-6 sm:grid-cols-10 gap-2">
            {DAYS.map((day, index) => (
              <label
                key={day}
                className={[
                  "flex items-center gap-2 text-gray-700 col-span-2",
                  index === 3 ? "col-start-2 sm:col-start-auto" : "",
                  index === 4 ? "col-start-4 sm:col-start-auto" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <input
                  type="checkbox"
                  name="preferredDays"
                  value={day}
                  checked={formData.preferredDays.includes(day)}
                  onChange={handleChange}
                  className="h-4 w-4"
                />
                <span>{day}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          <label htmlFor="preferredTimeOfDay" className="text-sm text-gray-600 mb-2">
            Preferred time of day
          </label>
          <select
            id="preferredTimeOfDay"
            name="preferredTimeOfDay"
            value={formData.preferredTimeOfDay}
            onChange={handleChange}
            className="p-4 border rounded-lg focus:ring-2 focus:ring-green-700 w-full"
          >
            <option value="">Select an option (optional)</option>
            <option value="Morning">Morning</option>
            <option value="Afternoon">Afternoon</option>
            <option value="Anytime">Anytime</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label htmlFor="schedulingNotes" className="text-sm text-gray-600 mb-2">
            Scheduling notes
          </label>
          <textarea
            id="schedulingNotes"
            name="schedulingNotes"
            placeholder="Gate codes, parking notes, best contact method, etc."
            value={formData.schedulingNotes}
            onChange={handleChange}
            rows={3}
            className="p-4 border rounded-lg focus:ring-2 focus:ring-green-700 w-full"
          />
        </div>
      </fieldset>

      <div>
        <label className="block text-gray-700">Upload up to 4 Photos (Optional)</label>
        <input
          key={fileInputKey}
          type="file"
          name="photos"
          accept="image/*"
          multiple
          onChange={handleChange}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
        />
      </div>

      <input
        type="text"
        name="promoCode"
        placeholder="Enter Promo Code"
        value={formData.promoCode}
        onChange={handleChange}
        className="p-4 border rounded-lg focus:ring-2 focus:ring-green-700 w-full"
      />

      {!isInstagramAttribution && (
        <div className="flex flex-col">
          <label htmlFor="howDidYouFindUs" className="text-gray-700 mb-2">
            How did you find us?
          </label>
          <select
            id="howDidYouFindUs"
            name="howDidYouFindUs"
            value={formData.howDidYouFindUs}
            onChange={handleChange}
            className="p-4 border rounded-lg focus:ring-2 focus:ring-green-700 w-full"
            required
          >
            <option value="" disabled>Select an option</option>
            {referralOptions}
          </select>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-green-700 text-white font-bold py-4 rounded-lg hover:bg-green-800 transition-all"
      >
        Request Estimate
      </button>

      <p role="status" className="text-center text-gray-700 mt-4">{status}</p>
    </form>
  );
}
