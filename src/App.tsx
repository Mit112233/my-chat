// src/App.tsx
import { useCallback, useState, type ChangeEvent, type FormEvent } from "react";
import {
	Box,
	Typography,
	Container,
	Paper,
	Stack,
	TextField,
	Button,
	useTheme,
	Card,
	CardContent,
	IconButton,
} from "@mui/material";
import {
	Send as SendIcon,
	Delete as DeleteIcon,
	Image as ImageIcon,
} from "@mui/icons-material";
import { v4 as uuidv4 } from "uuid";
import type { Colors, Message } from "./types";
import "./App.css";

const MAX_MESSAGE_LENGTH = 140;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_FILENAME_LENGTH = 100;

// 相対時間フォーマット
const formatRelativeTime = (date: string): string => {
	const now = new Date();
	const messageDate = new Date(date);
	const diffInMinutes = Math.floor(
		(now.getTime() - messageDate.getTime()) / (1000 * 60)
	);
	if (diffInMinutes < 1) return "たった今";
	if (diffInMinutes < 60) return `${diffInMinutes}分前`;

	const diffInHours = Math.floor(diffInMinutes / 60);
	if (diffInHours < 24) return `${diffInHours}時間前`;

	const diffInDays = Math.floor(diffInHours / 24);
	if (diffInDays < 7) return `${diffInDays}日前`;

	return messageDate.toLocaleDateString();
};

// ファイル検証
const validateFile = (file: File): string => {
	const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif"];
	if (!allowedTypes.includes(file.type)) {
		return "JPEG，PNG，GIF ファイルのみアップロード可能です";
	}

	if (file.size > MAX_FILE_SIZE) {
		return `ファイルサイズが大きすぎます（${
			MAX_FILE_SIZE / (1024 * 1024)
		} MB 以下にしてください）`;
	}

	if (file.name.length > MAX_FILENAME_LENGTH) {
		return `ファイル名が長すぎます（${MAX_FILENAME_LENGTH} 文字以内にしてください）`;
	}

	return "";
};

// Base64 に変換
const readImageAsDataURL = (file: File): Promise<string> => {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(reader.result as string);
		reader.onerror = () => reject(reader.error);
		reader.readAsDataURL(file);
	});
};

function App() {
	const [text, setText] = useState<string>("");
	const [messages, setMessages] = useState<Message[]>([]);
	const [isPosting, setIsPosting] = useState<boolean>(false);
	const [image, setImage] = useState<File | null>(null);
	const theme = useTheme();

	const colors: Colors = {
		primary: theme.palette.primary.main,
		secondary: theme.palette.secondary.main,
		background: theme.palette.background.default,
		surface: theme.palette.background.paper,
		gradient: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
	};

	const handleTextChange = (e: ChangeEvent<HTMLInputElement>) => {
		setText(e.target.value);
	};

	// 画像選択処理
	const handleSelectImage = useCallback(
		async (e: ChangeEvent<HTMLInputElement>): Promise<void> => {
			const file = e.target.files?.[0];
			if (file) {
				const error = validateFile(file);
				if (error) {
					alert(error);
					e.target.value = "";
					return;
				}
				setImage(file);
			}
		},
		[]
	);

	// 投稿処理
	const handlePost = useCallback(
		async (e: FormEvent<HTMLFormElement>): Promise<void> => {
			e.preventDefault();

			if (!text.trim() && !image) {
				alert("メッセージまたは画像を入力してください");
				return;
			}

			if (text.length > MAX_MESSAGE_LENGTH) {
				alert(`${MAX_MESSAGE_LENGTH}文字以内で入力してください`);
				return;
			}

			setIsPosting(true);

			try {
				const createdAt = new Date();
				const dateString = createdAt.toLocaleString();
				const imageData = image ? await readImageAsDataURL(image) : undefined;

				const newMessage: Message = {
					id: uuidv4(),
					text: text.trim(),
					image: imageData,
					imageName: image?.name,
					date: dateString,
					createdAt,
				};

				setMessages((prev) => [newMessage, ...prev]);
				setImage(null);
				setText("");
			} catch (error) {
				console.error("投稿中にエラーが発生しました:", error);
				alert("投稿に失敗しました。もう一度お試しください。");
			} finally {
				setIsPosting(false);
			}
		},
		[text, image]
	);

	// 投稿削除処理
	const deleteMessage = useCallback(
		(id: string) => {
			const message = messages.find((m) => m.id === id);
			if (!message) return;
			const previewText =
				message.text.length > 20
					? message.text.substring(0, 20) + "..."
					: message.text;
			if (window.confirm(`「${previewText}」を削除しますか？`)) {
				setMessages((prev) => prev.filter((m) => m.id !== id));
			}
		},
		[messages]
	);

	return (
		<Box
			sx={{
				minHeight: "100vh",
				background: colors.background,
				p: { xs: 2, md: 5 },
			}}
		>
			<Container
				maxWidth={false}
				sx={{
					width: { xs: "100%", md: "1200px" },
					mx: "auto",
					px: { xs: 1, md: 3 },
				}}
			>
				{/* ヘッダー */}
				<Paper
					elevation={3}
					sx={{
						borderRadius: { xs: 0, md: 6 },
						overflow: "hidden",
						mb: { xs: 3, md: 5 },
						background: colors.gradient,
						backdropFilter: "blur(20px)",
						py: { xs: 3, md: 6 },
						px: { xs: 2, md: 6 },
					}}
				>
					<Box sx={{ color: "#fff", textAlign: "center" }}>
						<Typography
							variant="h3"
							sx={{ mb: 1, fontSize: { xs: "1.8rem", md: "3rem" } }}
						>
							💬 チャットアプリ
						</Typography>
						<Typography
							variant="subtitle1"
							sx={{ fontSize: { xs: "1rem", md: "1.3rem" } }}
						>
							今の気持ちをシェアしましょう
						</Typography>
					</Box>
				</Paper>

				{/* 入力フォーム */}
				<Paper
					elevation={2}
					sx={{
						borderRadius: { xs: 2, md: 4 },
						p: { xs: 3, md: 6 },
						mb: { xs: 3, md: 5 },
						background: colors.surface,
						border: "1px solid rgba(59, 130, 246, 0.1)",
					}}
				>
					<form onSubmit={handlePost}>
						<Stack spacing={3}>
							<TextField
								placeholder="今の気持ちを書きましょう..."
								fullWidth
								multiline
								rows={5}
								variant="outlined"
								value={text}
								onChange={handleTextChange}
							/>

							{/* 画像プレビュー */}
							{image && (
								<Paper
									elevation={2}
									sx={{
										p: 2,
										borderRadius: 2,
										background: "rgba(255, 255, 255, 0.8)",
										border: "1px solid rgba(59, 130, 246, 0.1)",
									}}
								>
									<Typography
										variant="body2"
										color="text.secondary"
										sx={{ mb: 1 }}
									>
										📸 画像プレビュー
									</Typography>

									<Box sx={{ display: "flex", justifyContent: "center" }}>
										<Box
											component="img"
											alt="Preview"
											src={URL.createObjectURL(image)}
											sx={{
												maxWidth: "80%",
												maxHeight: 200,
												objectFit: "contain",
												borderRadius: 2,
												boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
												transition: "transform 0.3s ease",
												"&:hover": {
													transform: "scale(1.02)",
												},
											}}
										/>
									</Box>

									<Box
										sx={{
											display: "flex",
											justifyContent: "space-between",
											alignItems: "center",
											mt: 2,
										}}
									>
										<Typography variant="caption" color="text.secondary">
											{image.name} ({Math.round(image.size / 1024)}KB)
										</Typography>
										<Button
											size="small"
											color="error"
											startIcon={<DeleteIcon />}
											onClick={() => setImage(null)}
										>
											削除
										</Button>
									</Box>
								</Paper>
							)}

							{/* 画像選択 & 送信ボタン */}
							<Box
								sx={{
									display: "flex",
									gap: 2,
									alignItems: "center",
									flexDirection: { xs: "column", sm: "row" },
								}}
							>
								<Button
									variant="outlined"
									component="label"
									startIcon={<ImageIcon />}
									sx={{
										flex: 1,
										width: { xs: "100%", sm: "auto" },
										height: 48,
										borderRadius: 2,
									}}
								>
									画像を追加
									<input
										type="file"
										hidden
										accept="image/png, image/jpg, image/jpeg, image/gif"
										onChange={handleSelectImage}
									/>
								</Button>

								<Button
									type="submit"
									variant="contained"
									disabled={(!text.trim() && !image) || isPosting}
									endIcon={<SendIcon />}
									sx={{
										py: 1.5,
										fontWeight: 600,
										borderRadius: 4,
										fontSize: "1rem",
										background: colors.gradient,
										":hover": {
											background: colors.gradient,
											transform: "translateY(-2px)",
										},
									}}
								>
									{isPosting ? "送信中…" : "送信"}
								</Button>
							</Box>
						</Stack>
					</form>
				</Paper>

				{/* 投稿一覧 */}
				<Stack spacing={3}>
					{messages.length === 0 ? (
						<Paper
							elevation={1}
							sx={{
								p: { xs: 5, md: 6 },
								textAlign: "center",
								background: "rgba(255,255,255,0.7)",
								borderRadius: 4,
							}}
						>
							<Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
								📝 まだメッセージがありません
							</Typography>
							<Typography variant="body2" color="text.secondary">
								上のフォームから最初のメッセージを投稿してみましょう！
							</Typography>
						</Paper>
					) : (
						messages.map((message) => (
							<Card
								key={message.id}
								elevation={3}
								sx={{ borderRadius: 3, position: "relative" }}
							>
								<CardContent sx={{ p: { xs: 2, sm: 3 } }}>
									{/* 日時表示 */}
									<Typography
										variant="caption"
										color="text.secondary"
										sx={{ mb: 1 }}
									>
										{formatRelativeTime(message.date)}
									</Typography>

									{/* テキスト表示 */}
									<Typography
										variant="body1"
										component="p"
										sx={{
											lineHeight: 1.7,
											color: "#1f2937",
											mb: message.image ? 2 : 0,
										}}
									>
										{message.text}
									</Typography>

									{/* 画像表示 */}
									{message.image && (
										<Box
											sx={{ display: "flex", justifyContent: "center", mt: 2 }}
										>
											<Box
												component="img"
												src={message.image}
												alt={message.imageName}
												sx={{
													maxWidth: "100%",
													maxHeight: 400,
													objectFit: "contain",
													borderRadius: 2,
													boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
													transition: "transform 0.3s ease",
													"&:hover": { transform: "scale(1.02)" },
												}}
											/>
										</Box>
									)}

									{/* 削除ボタン */}
									<IconButton
										size="small"
										color="error"
										sx={{ position: "absolute", top: 8, right: 8 }}
										onClick={() => deleteMessage(message.id)}
									>
										<DeleteIcon fontSize="small" />
									</IconButton>
								</CardContent>
							</Card>
						))
					)}
				</Stack>
			</Container>
		</Box>
	);
}

export default App;
