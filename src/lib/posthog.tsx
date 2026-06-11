import { useRouterState } from "@tanstack/react-router";
import posthog from "posthog-js";
import { useEffect } from "react";

export function initPostHog() {
	if (typeof window === "undefined") return;

	const key = import.meta.env.VITE_PUBLIC_POSTHOG_KEY;
	const host = import.meta.env.VITE_PUBLIC_POSTHOG_HOST;

	if (!key || !host) {
		console.warn("PostHog configuration missing; analytics disabled.");
		return;
	}

	posthog.init(key, {
		api_host: host,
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
