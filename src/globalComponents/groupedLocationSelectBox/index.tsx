import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import FlightIcon from "@mui/icons-material/Flight";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SearchIcon from "@mui/icons-material/Search";
import {
  Box,
  ClickAwayListener,
  Collapse,
  IconButton,
  InputBase,
  MenuItem,
  Paper,
  Popper,
  Typography,
} from "@mui/material";
import React, { useState } from "react";

export interface LocationChildOption {
  label: string;
  subtitle: string;
  code?: string;
  distance?: string;
}

export interface GroupedLocationOption {
  label: string;
  subtitle: string;

  children?: LocationChildOption[];
}

interface GroupedLocationSelectBoxProps {
  value: string;
  onChange: (value: string) => void;
  options: GroupedLocationOption[];
  placeholder?: string;
  prefixIcon?: React.ReactNode;
  onSearch?: (search: string) => void;
}

const GroupedLocationSelectBox: React.FC<GroupedLocationSelectBoxProps> = ({
  value,
  onChange,
  options,
  placeholder = "Search locations",
  prefixIcon,
  onSearch,
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [search, setSearch] = useState("");

  const handleToggle = (label: string) => {
    setExpanded((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const open = Boolean(anchorEl);

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    setSearch("");
  };

  const handleClose = () => setAnchorEl(null);

  const filtered = options.filter((opt) =>
    opt.label?.toLowerCase().includes(search?.toLowerCase?.() || "")
  );

  return (
    <ClickAwayListener onClickAway={handleClose}>
      <Box>
        {/* Input box */}
        <Box
          onClick={handleOpen}
          className="cursor-pointer rounded-md border border-gray p-4 w-64 flex items-center gap-2 box-border"
          sx={{ backgroundColor: "#fff", width: "98%" }}
        >
          {prefixIcon}
          <Typography variant="body2">
            {value?.includes(" | ") ? (
              <>
                {value.split(" | ")[0]}
                <Typography
                  component="span"
                  sx={{ fontSize: 12, color: "gray", ml: 0.5 }}
                >
                  {value.split(" | ")[1]}
                </Typography>
              </>
            ) : (
              value || "Select location"
            )}
          </Typography>
        </Box>

        {/* Dropdown options */}
        <Popper open={open} anchorEl={anchorEl} placement="bottom-start">
          <Paper
            sx={{ mt: 1, width: 350, p: 1, borderRadius: 2, boxShadow: 3 }}
          >
            <Box className="flex items-center px-2 mb-2">
              <SearchIcon fontSize="small" />
              <InputBase
                fullWidth
                placeholder={placeholder}
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  onSearch?.(e.target.value);
                }}
                sx={{ ml: 1 }}
              />
            </Box>

            {filtered.map((opt, i) => (
              <Box key={i}>
                {/* City option */}
                <MenuItem
                  onClick={() => onChange(opt.label)}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    fontFamily: "Manrope",
                    py: 1.5,
                  }}
                >
                  <Box className="flex gap-2 items-start">
                    <LocationOnIcon fontSize="small" />
                    <Box>
                      <Typography fontWeight={500} fontSize={14}>
                        {opt.label}
                      </Typography>
                      <Typography fontSize={12} color="text.secondary">
                        {opt.subtitle}
                      </Typography>
                    </Box>
                  </Box>
                  {opt.children?.length ? (
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggle(opt.label);
                      }}
                    >
                      {expanded[opt.label] ? (
                        <ExpandLessIcon fontSize="small" />
                      ) : (
                        <ExpandMoreIcon fontSize="small" />
                      )}
                    </IconButton>
                  ) : null}
                </MenuItem>

                {/* Airport children */}
                <Collapse in={expanded[opt.label]}>
                  {opt.children?.map((child, idx) => (
                    <MenuItem
                      key={idx}
                      onClick={() => onChange(`${opt.label} | ${child.code}`)}
                      sx={{ pl: 5, py: 1 }}
                    >
                      <Box>
                        <Box className="flex items-center gap-2">
                          <FlightIcon fontSize="small" />
                          <Typography fontWeight={500} fontSize={14}>
                            {child.label}
                          </Typography>
                        </Box>
                        <Typography fontSize={12} color="text.secondary">
                          {child.code} · {child.distance}
                        </Typography>
                      </Box>
                    </MenuItem>
                  ))}
                </Collapse>
              </Box>
            ))}
          </Paper>
        </Popper>
      </Box>
    </ClickAwayListener>
  );
};

export default GroupedLocationSelectBox;
