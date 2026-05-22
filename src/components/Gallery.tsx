import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { galleryCars } from '../data/carData';

function Gallery() {
  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      
      <Box sx={{ display: { xs: 'flex', sm: 'none' }, flexDirection: 'column', gap: '6px' }}>
        {galleryCars.map((car) => (
          <Box key={car.id} sx={{ width: '100%', height: '200px', overflow: 'hidden' }}>
            <img
              src={car.img}
              alt={car.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Box>
        ))}
      </Box>

      <Box
        sx={{
          display: { xs: 'none', sm: 'flex', lg: 'none' },
          flexDirection: 'column',
          gap: '6px',
        }}
      >
        <Box sx={{ display: 'flex', gap: '6px', height: '260px' }}>
          <Box sx={{ width: 'calc(50% - 3px)', overflow: 'hidden' }}>
            <img
              src={galleryCars[0].img}
              alt={galleryCars[0].title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Box>
          <Box sx={{ width: 'calc(50% - 3px)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <Box sx={{ height: 'calc(50% - 3px)', overflow: 'hidden' }}>
              <img src={galleryCars[1].img} alt={galleryCars[1].title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </Box>
            <Box sx={{ height: 'calc(50% - 3px)', overflow: 'hidden' }}>
              <img src={galleryCars[2].img} alt={galleryCars[2].title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </Box>
          </Box>
        </Box>
        
        <Box sx={{ display: 'flex', gap: '6px', height: '260px' }}>
          <Box sx={{ width: 'calc(50% - 3px)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <Box sx={{ height: 'calc(50% - 3px)', overflow: 'hidden' }}>
              <img src={galleryCars[3].img} alt={galleryCars[3].title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </Box>
            <Box sx={{ height: 'calc(50% - 3px)', overflow: 'hidden' }}>
              <img src={galleryCars[4].img} alt={galleryCars[4].title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </Box>
          </Box>
          <Box sx={{ width: 'calc(50% - 3px)', overflow: 'hidden' }}>
            <img
              src={galleryCars[5].img}
              alt={galleryCars[5].title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          display: { xs: 'none', lg: 'flex' },
          height: '260px',
          gap: '6px',
        }}
      >
        <Box sx={{ width: '250px', height: '100%', overflow: 'hidden', flexShrink: 0 }}>
          <img
            src={galleryCars[0].img}
            alt={galleryCars[0].title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Box>

        <Box sx={{ flex: 1, minWidth: 0, height: '100%' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '6px' }}>
            <Box sx={{ display: 'flex', gap: '6px', height: 'calc(50% - 3px)' }}>
              <Box sx={{ flex: 1, overflow: 'hidden' }}>
                <img src={galleryCars[1].img} alt={galleryCars[1].title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
              <Box sx={{ flex: 1, overflow: 'hidden' }}>
                <img src={galleryCars[2].img} alt={galleryCars[2].title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: '6px', height: 'calc(50% - 3px)' }}>
              <Box sx={{ flex: 1, overflow: 'hidden' }}>
                <img src={galleryCars[3].img} alt={galleryCars[3].title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
              <Box sx={{ flex: 1, overflow: 'hidden' }}>
                <img src={galleryCars[4].img} alt={galleryCars[4].title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
            </Box>
          </Box>
        </Box>

        <Box sx={{ width: '250px', height: '100%', overflow: 'hidden', flexShrink: 0 }}>
          <img
            src={galleryCars[5].img}
            alt={galleryCars[5].title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Box>
      </Box>
    </Container>
  );
}

export default Gallery;