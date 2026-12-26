// import { useEffect, useState } from "react";
// import api from "../api/client";

// export function usePortfolio() {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let mounted = true;
//     Promise.all([
//       api.get("/profile"),
//       api.get("/skills"),
//       api.get("/projects"),
//       api.get("/education"),
//       api.get("/experience"),
//       api.get("/certifications"),
//       api.get("/social-links"),
//       api.get("/settings"),
//     ])
//       .then(([profile, skills, projects, education, experience, certifications, social, settings]) => {
//         if (!mounted) return;
//         setData({
//           profile: profile.data,
//           skills: skills.data,
//           projects: projects.data,
//           education: education.data,
//           experience: experience.data,
//           certifications: certifications.data,
//           social: social.data,
//           settings: settings.data,
//         });
//       })
//       .catch(() => {
//         if (mounted) setError("Unable to load portfolio content.");
//       })
//       .finally(() => {
//         if (mounted) setLoading(false);
//       });
//     return () => {
//       mounted = false;
//     };
//   }, []);

//   return { data, loading, error };
// }
import { useEffect, useState } from "react";
import api from "../api/client";
import { defaultPortfolio } from "./defaultportfolio";

const endpoints = {
  profile: "/profile",
  skills: "/skills",
  projects: "/projects",
  education: "/education",
  experience: "/experience",
  certifications: "/certifications",
  social: "/social-links",
  settings: "/settings",
};

export function usePortfolio() {
  // Website open hote hi default data dikhega
  const [data, setData] = useState(defaultPortfolio);

  // API loading ke liye website block nahi hogi
  const [loading] = useState(false);
  const [error] = useState("");

  useEffect(() => {
    let mounted = true;
    let fetching = false;

    const fetchPortfolio = async () => {
      // Previous request chal rahi ho to duplicate request mat bhejo
      if (fetching) return;

      fetching = true;

      try {
        const keys = Object.keys(endpoints);

        // Sabhi APIs independently fetch hongi
        const results = await Promise.allSettled(
          keys.map((key) =>
            api.get(endpoints[key], {
              timeout: 10000,
            })
          )
        );

        if (!mounted) return;

        setData((previous) => {
          const updated = { ...previous };

          results.forEach((result, index) => {
            if (
              result.status === "fulfilled" &&
              result.value.data != null
            ) {
              updated[keys[index]] = result.value.data;
            }
          });

          return updated;
        });

      } catch (err) {
        console.error("Portfolio API error:", err);
      } finally {
        fetching = false;
      }
    };

    // First API call
    fetchPortfolio();

    // Har 30 seconds mein backend dobara check hoga
    const interval = setInterval(fetchPortfolio, 30000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  return { data, loading, error };
}
