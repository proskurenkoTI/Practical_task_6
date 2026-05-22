import React from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { mainContent } from '../data/carData';

function Content() {
  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', lg: 'row' }, 
        gap: 4 
      }}>
        
        <Box sx={{minWidth: 0 }}>
          
          <Box
            sx={{ 
              border: '2px solid black',
              p: 2,
              mb: 4,
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' }, 
              flexWrap: 'wrap',
              gap: { xs: 2, md: 0 } 
            }}
          >
            <Typography variant="h5" sx={{ width: '100%', textAlign: 'center', mb: 2 }}>
              {mainContent.leftTop.title}
            </Typography>
            
            <Box sx={{ flex: 1, minWidth: '200px', pr: { md: 2 } }}>
              <Typography variant="body2" sx={{ textAlign: 'justify' }}>
                {mainContent.leftTop.description[0]}
              </Typography>
            </Box>
            
            <Box sx={{ flex: 1, minWidth: '200px', pr: { md: 2 } }}>
              <Typography variant="body2" sx={{ textAlign: 'justify' }}>
                {mainContent.leftTop.description[1]}
              </Typography>
              <Button variant="contained" size="small" sx={{ mt: 2, ml: { md: 10 } }}>
                Подробнее&gt;&gt;
              </Button>
            </Box>
            
            <Box sx={{ flex: 1, minWidth: '200px' }}>
              <img
                src={mainContent.leftTop.img}
                alt={mainContent.leftTop.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </Box>
          </Box>

          <Box
            sx={{
              border: '2px solid black',
              p: 2,
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' }, 
              flexWrap: 'wrap',
              gap: { xs: 2, md: 0 }
            }}
          >
            <Typography variant="h5" sx={{ width: '100%', textAlign: 'center', mb: 2 }}>
              {mainContent.leftBottom.title}
            </Typography>
            
            <Box sx={{ flex: 1, minWidth: '200px', pr: { md: 2 } }}>
              <Typography variant="body2" sx={{ textAlign: 'justify' }}>
                {mainContent.leftBottom.description[0]}
              </Typography>
            </Box>
            
            <Box sx={{ flex: 1, minWidth: '200px' }}>
              <img
                src={mainContent.leftBottom.img}
                alt={mainContent.leftBottom.title}
                style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
              />
            </Box>
            
            <Box sx={{ flex: 1, minWidth: '200px', pl: { md: 2 } }}>
              <Typography variant="body2" sx={{ textAlign: 'justify' }}>
                {mainContent.leftBottom.description[1]}
              </Typography>
              <Button variant="contained" size="small" sx={{ mt: 2 }}>
                Подробнее&gt;&gt;
              </Button>
            </Box>
          </Box>
        </Box>



        <Box
          sx={{
            flex: 1,
            minWidth: '250px',
            borderLeft: { lg: '2px solid black' }, 
            pl: { lg: 3 },
            mt: { xs: 2, lg: 0 } 
          }}
        >
          {mainContent.rightItems.map((item) => (
            <Box
              key={item.id}
              sx={{
                display: 'flex',
                mb: 3,
                pb: 2,
                borderBottom: '1px solid #eee',
                flexDirection: { xs: 'column', sm: 'row' }, 
                gap: { xs: 2, sm: 0 } 
              }}
            >
              <Box sx={{ flex: 1, minWidth: '150px', pr: { sm: 2 } }}>
                <Typography variant="h6">{item.title}</Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  {item.description}
                </Typography>
                <Button variant="contained" size="small" sx={{ mt: 2 }}>
                  Подробнее&gt;&gt;
                </Button>
              </Box>
              
              <Box sx={{ flex: 1, minWidth: '120px' }}>
                <img
                  src={item.img}
                  alt={item.title}
                  style={{ width: '100%', height: '120px', objectFit: 'cover' }}
                />
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Container>
  );
}

export default Content;