import { Drawer, Box, List, ListItem, ListItemIcon, ListItemText, Badge } from '@mui/material';
import { People, PersonAdd, Notifications } from '@mui/icons-material';

interface FriendsSidebarProps {
    activeTab: 'friends' | 'add' | 'pending';
    onTabChange: (tab: 'friends' | 'add' | 'pending') => void;
    pendingRequestsCount: number;
}

export default function FriendsSidebar({ activeTab, onTabChange, pendingRequestsCount }: FriendsSidebarProps) {

    const tabs = [
        { id: 'friends' as const, label: 'Your Friends', icon: <People /> },
        { id: 'add' as const, label: 'Add Friend', icon: <PersonAdd /> },
        { id: 'pending' as const, label: 'Pending Requests', icon: <Notifications />, badge: pendingRequestsCount }
    ];

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: 280,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: 280,
                    boxSizing: 'border-box',
                    bgcolor: 'background.paper',
                    borderRight: '1px solid rgba(255,255,255,0.1)',
                    pt: 2
                },
            }}
        >
            <Box sx={{ px: 2 }}>
                <List sx={{ p: 0 }}>
                    {tabs.map((tab) => (
                        <ListItem
                            key={tab.id}
                            onClick={() => onTabChange(tab.id)}
                            sx={{
                                mb: 1,
                                borderRadius: 2,
                                cursor: 'pointer',
                                bgcolor: activeTab === tab.id ? 'rgba(106, 27, 154, 0.2)' : 'transparent',
                                '&:hover': {
                                    bgcolor: activeTab === tab.id
                                        ? 'rgba(106, 27, 154, 0.3)'
                                        : 'rgba(106, 27, 154, 0.1)'
                                },
                                transition: 'background-color 0.2s'
                            }}
                        >
                            <ListItemIcon sx={{ color: activeTab === tab.id ? 'secondary.main' : 'text.secondary' }}>
                                {tab.badge && tab.badge > 0 ? (
                                    <Badge badgeContent={tab.badge} color="secondary">
                                        {tab.icon}
                                    </Badge>
                                ) : (
                                    tab.icon
                                )}
                            </ListItemIcon>
                            <ListItemText
                                primary={tab.label}
                                primaryTypographyProps={{
                                    fontWeight: activeTab === tab.id ? 'bold' : 'normal',
                                    color: activeTab === tab.id ? 'text.primary' : 'text.secondary'
                                }}
                            />
                        </ListItem>
                    ))}
                </List>
            </Box>
        </Drawer>
    );
}





