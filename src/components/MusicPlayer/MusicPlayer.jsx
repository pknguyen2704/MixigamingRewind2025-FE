import { useState } from 'react';
import AudioPlayer, { RHAP_UI } from 'react-h5-audio-player'
import 'react-h5-audio-player/lib/styles.css';
import { Box, Typography, List, ListItemButton, IconButton } from '@mui/material';
import BoTocCungGia from '~/assets/music/BoTocCungGia.mp3';
import TinhYeuBatComRang from '~/assets/music/TinhYeuBatComRang.mp3';
import DoDungDoi from '~/assets/music/DoDungDoi.mp3';
import DoToc2 from '~/assets/music/DoToc2.mp3';
import Streamdenbaogio from '~/assets/music/Streamdenbaogio.mp3';
import TocCa from '~/assets/music/TocCa.mp3';
import QueueMusicIcon from '@mui/icons-material/QueueMusic';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import SkipNextIcon from '@mui/icons-material/SkipNext';
import SkipPreviousIcon from '@mui/icons-material/SkipPrevious';
import LoopIcon from '@mui/icons-material/Loop';
const MusicPlayer = () => {
    const tracks = [
        { src: TocCa, title: 'Tộc ca', artist: 'Phúc Du x SonBeat' },
        { src: Streamdenbaogio, title: 'Stream đến bao giờ', artist: 'Độ Mixi ft. Bạn sáng tác' },
        { src: DoToc2, title: 'Độ tộc 2', artist: 'Masew x Phúc Du x Pháo x Độ Mixi' },
        { src: TinhYeuBatComRang, title: 'Tình yêu bát cơm rang', artist: 'Thiện Hưng ft. Cường' },
        { src: DoDungDoi, title: 'Độ Đúng Đời', artist: 'Thiện Hưng' },
        { src: BoTocCungGia, title: 'Bộ Tộc Cùng Già', artist: 'Thiện Hưng x Entidi x Dũng Đặng' },

    ];

    const [index, setIndex] = useState(0);
    const [open, setOpen] = useState(false);

    const next = () => setIndex(i => (i + 1) % tracks.length);
    const prev = () => setIndex(i => (i - 1 + tracks.length) % tracks.length);
        
    return (
        <Box sx={{
            gap: 1,
            // bgcolor: 'red',
            height: '100%',
            alignItems: 'center',
        }}>

            {/* Dropdown playlist */}
            {open && (
                <Box
                sx={{
                    maxHeight: 250,
                    overflowY: 'auto',
                    px: 2,
                    pb: 1
                }}
                >
                <Typography sx={{ fontWeight: 600 }}>
                    Playlist
                </Typography>
                <List dense>
                    {tracks.map((t, i) => (
                    <ListItemButton
                        key={i}
                        selected={i === index}
                        onClick={() => setIndex(i)}
                        sx={{ borderRadius: 2 }}
                    >
                        <MusicNoteIcon/>
                        {t.title} - {t.artist}
                    </ListItemButton>
                    ))}
                </List>
                </Box>
            )}

            {/* Player bar */}
            <AudioPlayer
                src={tracks[index].src}
                autoPlayAfterSrcChange
                showJumpControls={false}
                showSkipControls
                onClickNext={next}
                onClickPrevious={prev}
                onEnded={next}
                header={null}
                layout='horizontal-reverse'
                style={{
                    background: 'transparent',
                }}
                customAdditionalControls={
                    [
                        <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            px: 2,
                            py: 1,
                            gap: 1
                        }}
                        >
                            <IconButton onClick={() => setOpen(o => !o)}>
                                <QueueMusicIcon/>
                            </IconButton>
                            <Typography sx={{ flexGrow: 1, fontWeight: 600 }}>
                                {tracks[index].title} - {tracks[index].artist}
                            </Typography>

                        </Box>
                    ]
                }
                customIcons={{
                    play: <PlayArrowIcon style={{ color: '#ff4081' }} />,
                    pause: <PauseIcon style={{ color: '#ff4081' }} />,
                    next: <SkipNextIcon style={{ color: '#ff4081' }} />,
                    previous: <SkipPreviousIcon style={{ color: '#ff4081' }} />,
                    loop: <LoopIcon style={{ color: '#ff4081' }} />
                }}
            />
        </Box>
    );
};

export default MusicPlayer;
