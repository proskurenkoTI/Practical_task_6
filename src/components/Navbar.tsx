import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import { styled } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Drawer from '@mui/material/Drawer';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexShrink: 0,
  borderRadius: `calc(${theme.shape.borderRadius}px + 8px)`,
  border: '1px solid',
  borderColor: theme.palette.divider,
  padding: '8px 12px',
  backgroundColor: '#fff',
}));

interface NavbarProps {
  active: string;
}

function Navbar({ active }: NavbarProps) {
  const [open, setOpen] = React.useState(false);
  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  const getButtonVariant = (buttonId: string) => {
    return active === buttonId ? 'contained' : 'text';
  };

  const getMenuItemStyle = (itemId: string) => ({
    ...(active === itemId && {
      backgroundColor: '#1976d2',
      color: 'white',
    }),
    '&:hover': {
      backgroundColor: '#e3f2fd',
      ...(active === itemId && {
        backgroundColor: '#1565c0',
      }),
    },
  });

  return (
    <AppBar
      position="static"
      sx={{
        boxShadow: 0,
        bgcolor: 'transparent',
        mt: '28px',
      }}
    >
      <Container maxWidth="xl">
        <StyledToolbar>
          <Typography variant="h6" sx={{ color: '#5d8aa8', fontWeight: 'bold' }}>
            Машины с самым большим клиренсом
          </Typography>

          <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
            <Button
              variant={getButtonVariant('1')}
              color="info"
              size="medium"
            >
              Главная
            </Button>
            <Button
              variant={getButtonVariant('2')}
              color="info"
              size="medium"
            >
              Список машин
            </Button>
            <Button
              variant={getButtonVariant('3')}
              color="info"
              size="medium"
            >
              Контакты
            </Button>
          </Box>

          <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
            <IconButton aria-label="Menu button" onClick={toggleDrawer(true)}>
              <MenuIcon />
            </IconButton>
            <Drawer anchor="top" open={open} onClose={toggleDrawer(false)}>
              <Box>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                  }}
                >
                  <IconButton onClick={toggleDrawer(false)}>
                    <CloseRoundedIcon />
                  </IconButton>
                </Box>
                <MenuList>
                  <MenuItem onClick={toggleDrawer(false)} sx={getMenuItemStyle('1')}>
                    Главная
                  </MenuItem>
                  <MenuItem onClick={toggleDrawer(false)} sx={getMenuItemStyle('2')}>
                    Список машин
                  </MenuItem>
                  <MenuItem onClick={toggleDrawer(false)} sx={getMenuItemStyle('3')}>
                    Контакты
                  </MenuItem>
                </MenuList>
              </Box>
            </Drawer>
          </Box>
        </StyledToolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;