import { Box, Card, Typography, LinearProgress } from '@mui/material';
import { CheckCircle, LockOutlined } from '@mui/icons-material';

export interface Achievement {
    id: number;
    title: string;
    description: string;
    unlocked: boolean;
    icon: string;
}

interface AchievementsCardProps {
    achievementsUnlocked: number;
    achievementsTotal: number;
    achievements: Achievement[];
}

export default function AchievementsCard({
                                             achievementsUnlocked,
                                             achievementsTotal,
                                             achievements
                                         }: AchievementsCardProps) {
    const achievementProgress = achievementsTotal > 0
        ? (achievementsUnlocked / achievementsTotal) * 100
        : 0;

    return (
        <Card sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
                Achievements
            </Typography>

            <Box sx={{ mb: 3 }}>
                <Typography variant="h6" sx={{ mb: 1 }}>
                    You have unlocked {achievementsUnlocked}/{achievementsTotal} ({Math.round(achievementProgress)}%)
                </Typography>
                <LinearProgress
                    variant="determinate"
                    value={achievementProgress}
                    sx={{ height: 12, borderRadius: 6 }}
                />
            </Box>

            {achievements.length === 0 ? (
                <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
                    No achievements available for this game yet.
                </Typography>
            ) : (
                <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 2 }}>
                    {achievements.map((achievement) => (
                        <Card
                            key={achievement.id}
                            sx={{
                                p: 2,
                                opacity: achievement.unlocked ? 1 : 0.5,
                                border: achievement.unlocked ? '2px solid #ffd700' : '1px solid rgba(255,255,255,0.1)',
                                position: 'relative'
                            }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Typography sx={{ fontSize: '2rem' }}>
                                    {achievement.icon}
                                </Typography>
                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                                        {achievement.title}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {achievement.description}
                                    </Typography>
                                </Box>
                                {achievement.unlocked ? (
                                    <CheckCircle sx={{ color: '#ffd700' }} />
                                ) : (
                                    <LockOutlined sx={{ color: 'text.secondary' }} />
                                )}
                            </Box>
                        </Card>
                    ))}
                </Box>
            )}
        </Card>
    );
}