import React from 'react';
import {
    Box,
    Grid,
    Card,
    CardContent,
    Typography,
    Divider,
    Chip,
    Stack,
} from '@mui/material';
import {
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
    Legend,
} from 'recharts';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { youtubeStats } from '~/data/stats_final';
import Hianhem from './Hianhem';
import { useTheme } from '@mui/material/styles';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
const Dashboard = () => {
    const theme = useTheme();
    const COLORS = [
        theme.palette.primary.main,   // đỏ chủ đạo
        theme.palette.secondary?.main || '#FF4C4C', // fallback nếu secondary chưa có
        theme.palette.success.main,   // xanh success
        theme.palette.warning.main,   // cam warning
        theme.palette.error.main,     // đỏ error
        theme.palette.info.main       // xanh info
    ];
    const getEmbedUrl = (url) => {
        if (!url) return "";
        if (url.includes("shorts/")) return url.replace("shorts/", "embed/");
        if (url.includes("youtu.be")) {
            const id = url.split("youtu.be/")[1];
            return `https://www.youtube.com/embed/${id}`;
        }
        return url.replace("watch?v=", "embed/");
    };

    const overview = [
        { label: 'Số người đăng ký', value: youtubeStats.channel_info.subscribers },
        { label: 'Tổng số video', value: youtubeStats.stats_2025.total_videos },
        { label: 'Tổng lượt xem', value: youtubeStats.stats_2025.total_views },
        { label: 'Tổng lượt thích', value: youtubeStats.stats_2025.total_likes },
        { label: 'Tổng bình luận', value: youtubeStats.stats_2025.total_comments },
        { label: 'Trung bình lượt thích/video', value: Math.round(youtubeStats.stats_2025.avg_likes) },
        { label: 'Trung bình bình luận/video', value: Math.round(youtubeStats.stats_2025.avg_comments) },
        { label: 'Trung bình lượt xem/video', value: Math.round(youtubeStats.stats_2025.avg_views) }
    ];
    

    const videoTypes = Object.entries(youtubeStats.stats_2025.type_count).map(([type, value]) => ({
        name: type,
        value
    }));

    const gameStats = youtubeStats.stats_2025.game_statistics;
    const topGames = Object.entries(gameStats.games)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 10);

    return (
        <Box sx={{ width: '100%', px: { xs: 1, sm: 3, md: 6 }, py: 4}}>
            {/* Header */}
            <Box sx={{ textAlign: 'center', mb: 3 }}>
                <Typography variant="h4" color="primary" fontWeight={700}>2025 CÙNG MIXIGAMING</Typography>
                <Typography variant="caption" color="text.secondary">Số liệu được cập nhật đến 17h ngày 27/12/2025</Typography>
            </Box>
            <Divider sx={{ mb: 4 }} />

            {/* YouTube Overview */}
            <Box sx={{ mb: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <YouTubeIcon color="primary" />
                    <Typography variant="h6" fontWeight={700} color="primary">Thống kê kênh YouTube Mixigaming năm 2025</Typography>
                </Box>

                <Grid container spacing={3}>
                    {overview.map((item, idx) => (
                        <Grid item xs={12} sm={6} md={3} key={idx}>
                            <Card sx={{
                                borderRadius: 2,
                                boxShadow: 3,
                                transition: "all 0.3s",
                                "&:hover": { transform: "scale(1.03)", boxShadow: 6 }
                            }}>
                                <CardContent>
                                    <Typography variant="subtitle1" color="text.secondary">{item.label}</Typography>
                                    <Typography variant="h5" fontWeight={700}>{item.value.toLocaleString()}</Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Box>

            {/* Video Types Pie Chart */}
            <Card sx={{ mb: 4, p: 3, borderRadius: 3, boxShadow: 3 }}>
                <Typography variant="subtitle1" color="text.secondary">Loại video</Typography>
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={videoTypes.map(item => ({
                                ...item,
                                name: item.name === "short" ? "Video ngắn" :
                                      item.name === "upload" ? "Video đăng tải" :
                                      item.name === "livestream" ? "Restream" : item.name
                            }))}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            label
                        >
                            {videoTypes.map((_, index) => (
                                <Cell key={index} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </Card>

            {/* Top Games Bar Chart */}
            <Box sx={{ mb: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <SportsEsportsIcon color="primary" />
                    <Typography variant="h6" fontWeight={700} color="primary">Những game được chơi nhiều nhất</Typography>
                </Box>  
                                {/* Tổng số game và game chơi nhiều nhất */}
                <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="text.secondary">
                        Tổng số game đã chơi: {gameStats.total_unique_games}
                    </Typography>
                    <Typography variant="subtitle2" color="primary">
                        Game chơi nhiều nhất: {gameStats.most_played_game[0]} ({gameStats.most_played_game[1]} video)
                    </Typography>
                </Box>
                <Card sx={{ borderRadius: 3, boxShadow: 3, p: 3 }}>
                    <CardContent>
                        {/* Chart */}
                        <ResponsiveContainer width="100%" height={450}>
                            <BarChart
                                data={topGames}
                                margin={{ top: 20, right: 30, left: 20, bottom: 50 }}
                            >
                                {/* Grid line subtle */}
                                <CartesianGrid stroke={theme.palette.grey[800]} strokeDasharray="4 4" />

                                {/* Trục X: tên game */}
                                <XAxis
                                    dataKey="name"
                                    tick={{ fill: theme.palette.text.primary, fontSize: 12 }}
                                    angle={-45}
                                    textAnchor="end"
                                    interval={0}
                                />

                                {/* Trục Y: số lượng video */}
                                <YAxis
                                    tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                                />

                                {/* Tooltip tối, chữ sáng */}
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: theme.palette.background.paper,
                                        borderRadius: 8,
                                        border: 'none',
                                        boxShadow: theme.shadows[5],
                                        color: theme.palette.text.primary,
                                    }}
                                    itemStyle={{
                                        color: theme.palette.text.primary,
                                    }}
                                    cursor={{ fill: 'rgba(255,255,255,0.1)' }}
                                />

                                {/* Bar thẳng đứng, bo góc */}
                                <Bar
                                    dataKey="value"
                                    radius={[4, 4, 0, 0]}
                                    legendType="none" // tắt Legend "value" vô duyên
                                >
                                    {topGames.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={COLORS[index % COLORS.length]}
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </Box>

            <Divider sx={{ my: 4 }} />
            <Hianhem />
        </Box>
    );
};

export default Dashboard;
