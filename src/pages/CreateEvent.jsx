
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";

function CreateEvent() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    date: "",
    location: "",
    description: "",
    image: "",
  });

  const [errors, setErrors] = useState({});
  const [imageError, setImageError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  }

  function handleImageChange(e) {
    const file = e.target.files[0];

    setImageError("");

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setImageError("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setImageError("Image must be smaller than 2 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setFormData((previous) => ({
        ...previous,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Event title is required.";
    }

    if (!formData.category) {
      newErrors.category = "Please select a category.";
    }

    if (!formData.date) {
      newErrors.date = "Event date is required.";
    } else if (
      formData.date < new Date().toISOString().split("T")[0]
    ) {
      newErrors.date = "Event date cannot be in the past.";
    }

    if (!formData.location.trim()) {
      newErrors.location = "Event location is required.";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Event description is required.";
    } else if (formData.description.trim().length < 20) {
      newErrors.description =
        "Description must contain at least 20 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function celebrateEvent() {
    confetti({
      particleCount: 100,
      spread: 75,
      startVelocity: 35,
      origin: { y: 0.65 },
      colors: ["#E31B35", "#FF5266", "#6485FF", "#FFFFFF"],
    });

    setTimeout(() => {
      confetti({
        particleCount: 55,
        spread: 110,
        startVelocity: 25,
        origin: { x: 0.2, y: 0.65 },
        colors: ["#E31B35", "#FF5266", "#6485FF"],
      });

      confetti({
        particleCount: 55,
        spread: 110,
        startVelocity: 25,
        origin: { x: 0.8, y: 0.65 },
        colors: ["#E31B35", "#FF5266", "#6485FF"],
      });
    }, 250);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const savedEvents = JSON.parse(
        localStorage.getItem("evently-events") || "[]"
      );

      const newEvent = {
        ...formData,
        id: `local-${Date.now()}`,
        userId: "You",
        isLocal: true,
      };

      localStorage.setItem(
        "evently-events",
        JSON.stringify([newEvent, ...savedEvents])
      );
    } catch (error) {
      setErrors({
        form: "Unable to save your event. Please try again.",
      });
      return;
    }

    // Celebrate only after the event has been saved successfully.
    celebrateEvent();

    // Give the celebration a moment before returning home.
    setTimeout(() => {
      navigate("/");
    }, 1500);
  }

  return (
    <section className="create-event-page">
      <Link to="/" className="back-link">
        ← Back to Discover Events
      </Link>

      <div className="form-heading">
        <span className="section-label">SHARE YOUR EXPERIENCE</span>
        <h1>Create an Event</h1>
        <p>Bring people together by sharing your next exciting event.</p>
      </div>

      <form className="event-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Event Title</label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="e.g. Summer Music Festival"
            value={formData.title}
            onChange={handleChange}
          />
          {errors.title && <p className="field-error">{errors.title}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">Choose a category</option>
            <option value="Music & Entertainment">Music & Entertainment</option>
            <option value="Technology">Technology</option>
            <option value="Arts & Creativity">Arts & Creativity</option>
            <option value="Business">Business</option>
            <option value="Sports & Fitness">Sports & Fitness</option>
            <option value="Food & Culture">Food & Culture</option>
            <option value="Community">Community</option>
            <option value="Education">Education</option>
          </select>
          {errors.category && (
            <p className="field-error">{errors.category}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="date">Event Date</label>
          <input
            id="date"
            name="date"
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={formData.date}
            onChange={handleChange}
          />
          {errors.date && <p className="field-error">{errors.date}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="e.g. Addis Ababa"
            value={formData.location}
            onChange={handleChange}
          />
          {errors.location && (
            <p className="field-error">{errors.location}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="description">Event Description</label>
          <textarea
            id="description"
            name="description"
            rows="5"
            placeholder="Tell people what makes your event special..."
            value={formData.description}
            onChange={handleChange}
          />
          {errors.description && (
            <p className="field-error">{errors.description}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="image">Event Image</label>
          <input
            id="image"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />
          <small>Choose an image smaller than 2 MB.</small>

          {imageError && <p className="field-error">{imageError}</p>}

          {formData.image && (
            <div className="image-preview">
              <img src={formData.image} alt="Event preview" />
            </div>
          )}
        </div>

        {errors.form && <p className="field-error">{errors.form}</p>}

        <button type="submit" className="submit-button">
          Publish Event
        </button>
      </form>
    </section>
  );
}

export default CreateEvent;
