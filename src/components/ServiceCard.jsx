// src/components/ServiceCard.js
import React from 'react';
import { Card, Typography, Box } from '@mui/material';

const ServiceCard = ({ title, icon }) => {
  return (
    <Card
      elevation={2}
      sx={{
        borderRadius: 3,
        textAlign: 'center',
        padding: 2,
        height: '100px', 
        width: '100px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        transition: '0.3s',
        '&:hover': {
          boxShadow: 6,
          transform: 'translateY(-4px)',
        },
      }}
    >
      <Box
        component="img"
        src={icon}
        alt={title}
        sx={{ width: 48, height: 48, mb: 1,  objectFit: 'contain', }}
      />
      <Typography
       sx={{
          maxWidth: '100%',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }} variant="subtitle1" fontWeight="500" noWrap>
        {title}   
      </Typography>
    </Card>
  );
};

export default ServiceCard;
