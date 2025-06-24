import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import type { SelectChangeEvent } from "@mui/material";
import { Box, FormControl, MenuItem, Select, Typography } from "@mui/material";
import React from "react";

interface VariantSelectProps {
  value: string;
  options?: string[];
  onChange: (event: SelectChangeEvent) => void;
  icon?: React.ReactNode;
  fullWidth?: boolean;
  customMenu?: React.ReactNode;
  width?: number;
  open?: boolean;
  setOpen?: (val: boolean) => void;
}

const VariantSelectBox: React.FC<VariantSelectProps> = ({
  value,
  options = [],
  onChange,
  icon = <SwapHorizIcon fontSize="small" />,
  fullWidth = true,
  width,
  customMenu,
  open,
  setOpen,
}) => {
  const [isFocused, setIsFocused] = React.useState<boolean>(false);

  return (
    <FormControl fullWidth={fullWidth} size="small" variant="standard">
      <Select
        value={value}
        onChange={onChange}
        open={open}
        onOpen={() => setOpen?.(true)}
        onClose={() => {
          setIsFocused(false);
          setOpen?.(false);
        }}
        disableUnderline
        displayEmpty
        sx={{
          px: 2,
          py: 1,
          backgroundColor: "white",
          minWidth: 160,
          fontWeight: 500,
          borderBottom: `1px solid ${isFocused ? "#1a73e8" : "transparent"}`,
          transition: "border-color 0.2s ease",
          "& .MuiSelect-select": {
            display: "flex",
            alignItems: "center",
            gap: 1,
            padding: 0,
          },
        }}
        renderValue={(selected) => (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {icon}
            <Typography fontSize={14} className="font-manrope">
              {selected}
            </Typography>
          </Box>
        )}
        MenuProps={{
          PaperProps: {
            sx: {
              width: width,
              borderRadius: 2,
              boxShadow: 3,
            },
          },
        }}
      >
        {customMenu ? (
          <MenuItem
            disabled
            disableRipple
            disableTouchRipple
            disableGutters
            sx={{
              cursor: "default",
              "&.Mui-disabled": {
                opacity: 1,
                backgroundColor: "transparent",
                cursor: "default",
              },
              "&:hover": {
                backgroundColor: "transparent",
              },
              p: 1,
            }}
          >
            {customMenu}
          </MenuItem>
        ) : (
          options.map((option) => (
            <MenuItem key={option} value={option} sx={{ py: 1.5 }}>
              <Typography className="font-manrope">{option}</Typography>
            </MenuItem>
          ))
        )}
      </Select>
    </FormControl>
  );
};

export default VariantSelectBox;
