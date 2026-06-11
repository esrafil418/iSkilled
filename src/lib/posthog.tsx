import posthog from "posthog-js";
import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

export function initPostHog() {
	if (typeof window === "undefined") return;

	posthog.init(import.meta.env.VITE_PUBLIC_POSTHOG_KEY, {
		api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
		person_profiles: "identified_only",
		capture_pageview: false,
	});
}

export function PostHogPageviewTracker() {
	const location = useRouterState({ select: (s) => s.location });

	useEffect(() => {
		posthog.capture("$pageview", {
			$current_url: window.location.href,
		});
	}, [location.pathname, location.search]);

	return null;
}
