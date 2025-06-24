/* eslint-disable @typescript-eslint/no-explicit-any */
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { Box, Button, IconButton, MenuItem, Typography } from "@mui/material";
import React from "react";

interface PassengerMenuProps {
  initialPassengers: {
    adults: number;
    children: number;
    infantsSeat: number;
    infantsLap: number;
  };
  onDone: (newPassengers: PassengerMenuProps["initialPassengers"]) => void;
  onClose: () => void;
}

const PassengerDropdown: React.FC<PassengerMenuProps> = ({
  initialPassengers,
  onDone,
  onClose,
}) => {
  const [localPassengers, setLocalPassengers] =
    React.useState(initialPassengers);

  const handleChange = (key: keyof typeof localPassengers, delta: number) => {
    setLocalPassengers((prev) => ({
      ...prev,
      [key]: Math.max(0, prev[key] + delta),
    }));
  };

  return (
    <MenuItem
      disableRipple
      disabled
      sx={{
        "&.Mui-disabled": {
          opacity: 1,
          backgroundColor: "transparent",
          cursor: "default",
          userSelect: "auto",
          pointerEvents: "auto",
        },
        "&:hover": {
          backgroundColor: "transparent",
        },
        py: 0,
        px: 0,
      }}
    >
      <Box className="space-y-4 w-72 p-2">
        {[
          { label: "Adults", key: "adults" },
          { label: "Children", key: "children", sub: "Aged 2–11" },
          { label: "Infants", key: "infantsSeat", sub: "In seat" },
          { label: "Infants", key: "infantsLap", sub: "On lap" },
        ].map(({ label, key, sub }) => (
          <Box key={key} className="flex justify-between items-center">
            <Box>
              <Typography fontSize={14}>{label}</Typography>
              {sub && (
                <Typography fontSize={12} color="text.secondary">
                  {sub}
                </Typography>
              )}
            </Box>
            <Box className="flex items-center gap-2">
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  handleChange(key as any, -1);
                }}
                sx={{
                  border: "1px solid #ccc",
                  borderRadius: 1,
                  width: 32,
                  height: 32,
                  backgroundColor: "white",
                  "&:hover": { backgroundColor: "white" },
                }}
              >
                <RemoveIcon fontSize="small" />
              </IconButton>
              <Typography width={16} textAlign="center">
                {localPassengers[key as keyof typeof localPassengers]}
              </Typography>
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  handleChange(key as any, 1);
                }}
                sx={{
                  border: "1px solid #ccc",
                  borderRadius: 1,
                  width: 32,
                  height: 32,
                  backgroundColor: "white",
                  "&:hover": { backgroundColor: "white" },
                }}
              >
                <AddIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>
        ))}

        <Box className="flex justify-between pt-3">
          <Button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            sx={{
              textTransform: "none",
              fontWeight: 500,
              color: "#5f6368",
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={(e) => {
              e.stopPropagation();
              onDone(localPassengers);
              onClose();
            }}
            sx={{
              textTransform: "none",
              fontWeight: 500,
              color: "#1a73e8",
            }}
          >
            Done
          </Button>
        </Box>
      </Box>
    </MenuItem>
  );
};

export default PassengerDropdown;
