import type { GetSkillsData } from "#/dataconnect-generated";
import { Link } from "@tanstack/react-router";
import {
	ArrowBigUp,
	ArrowUpRight,
	Bookmark,
	Check,
	Copy,
	MessageSquare,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

type SkillCardProps = GetSkillsData["skills"][number]
const SkillCard = ({
	title,
	description,
	tags,
	createdAt,
	installCommand,
	author,
}: SkillCardProps) => {
	const authorName = authorEmail?.split("@")[0] || "Unknown";
	const createdDateLabel = createdAt
		? new Date(createdAt).toLocaleDateString()
		: "Unknown date";

		const category = tags[0] ?? "General";

	const [isCopied, setIsCopied] = useState(false);
	const resetTimer = useRef<number | null>(null);

	const handleCopyCommand = async () => {
		try {
			await navigator.clipboard.writeText(installCommand);
			setIsCopied(true);

			if (resetTimer.current) {
				window.clearTimeout(resetTimer.current);
			}

			resetTimer.current = window.setTimeout(() => {
				setIsCopied(false);
				resetTimer.current = null;
			}, 1500);
		} catch (error) {
			console.error("Failed to copy command:", error);
		}
	};

	useEffect(() => {
		return () => {
			if (resetTimer.current) {
				window.clearTimeout(resetTimer.current);
			}
		};
	}, []);

	return (
		<article className="skill-card">
			<Link
				to="/skills"
				tabIndex={-1}
				aria-label={`Open ${title}`}
				className="overlay"
			/>

			<div className="chrome">
				<div className="chrome-bar">
					<div className="lights">
						<div className="light red" />
						<div className="light amber" />
						<div className="light green" />
					</div>
					<div className="host">registry.sh</div>
				</div>
			</div>

			<div className="body">
				<div className="meta">
					<div className="author">
						<img src={author.imageUrl || '/logo512.png'} alt={`${author.username} avatar`}
						className="avatar" />
						<div className="author-copy">
							<p>{author.username}</p>
							<p>{createdDateLabel}</p>
						</div>
					</div>
					<p className="category">{category}</p>
				</div>
				<div className="summary">
					<Link to="/skills" className="title-link">
						<h3>{title}</h3>
					</Link>
					<p>{description}</p>
				</div>

				<div className="command">
					<div className="command-copy">
						<span>{">_"}</span>
						<p>{installCommand}</p>
					</div>
					<button
						type="button"
						className="copy"
						aria-label={
							isCopied
								? `Command copied for ${title}`
								: `Copy command for ${title}`
						}
						onClick={handleCopyCommand}
					>
						{isCopied ? <Check size={14} /> : <Copy size={14} />}
					</button>
				</div>

				<div className="footer">
					<div className="stats">
						<button type="button" className="upvote" disabled>
							<ArrowBigUp size={16} fill="currentColor" />
							<span>{tags.length}</span>
						</button>
						<div className="comments">
							<MessageSquare size={14} />
							<span>{author.email ? 1 : 0}</span>
						</div>
					</div>

					<div className="actions">
						<Link to="/skills" className="open" title={`Open ${title}`}>
							<span>Open</span>
							<ArrowUpRight size={14} />
						</Link>

						<button
							type="button"
							className="save"
							aria-label="Saved state"
							disabled
						>
							<Bookmark size={16} />
						</button>
					</div>
				</div>
			</div>
		</article>
	);
};

export default SkillCard;
