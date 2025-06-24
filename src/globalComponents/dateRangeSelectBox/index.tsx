import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { Box, IconButton } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { Dayjs } from "dayjs";
import React from "react";

interface Props {
  departureDate: Dayjs | null;
  returnDate: Dayjs | null;
  onChangeDeparture: (date: Dayjs | null) => void;
  onChangeReturn: (date: Dayjs | null) => void;
}

const DateRangeSelectBox: React.FC<Props> = ({
  departureDate,
  returnDate,
  onChangeDeparture,
  onChangeReturn,
}) => {
  const [openDeparture, setOpenDeparture] = React.useState(false);
  const [openReturn, setOpenReturn] = React.useState(false);

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box className="flex items-center border border-gray-300 rounded-md shadow-sm bg-white w-full h-0 px-4 py-[25px]">
        {/* Departure */}
        <div
          className={`flex items-center space-x-2 ${
            returnDate === null ? "w-full justify-between" : "w-1/2"
          }`}
        >
          <DatePicker
            open={openDeparture}
            onClose={() => setOpenDeparture(false)}
            value={departureDate}
            disableOpenPicker
            onChange={(newValue) => {
              onChangeDeparture(newValue);
              setOpenDeparture(false);
            }}
            format="ddd, D"
            slotProps={{
              textField: {
                placeholder: "Departure",
                variant: "standard",
                InputProps: {
                  disableUnderline: true,
                  startAdornment: (
                    <IconButton
                      onClick={() => setOpenDeparture(true)}
                      size="small"
                    >
                      <CalendarTodayIcon fontSize="small" />
                    </IconButton>
                  ),
                },
                className: "text-sm w-[100px]",
              },
            }}
          />
          <div className="flex">
            <IconButton
              size="small"
              onClick={() =>
                onChangeDeparture(
                  departureDate ? departureDate.subtract(1, "day") : null
                )
              }
            >
              <ChevronLeftIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              onClick={() =>
                onChangeDeparture(
                  departureDate ? departureDate.add(1, "day") : null
                )
              }
            >
              <ChevronRightIcon fontSize="small" />
            </IconButton>
          </div>
        </div>

        {/* Return */}
        {returnDate !== null && (
          <>
            <span className="w-[1px] h-[30px] bg-gray-300 mx-2" />
            <div className="flex items-center justify-end w-1/2 space-x-2">
              <DatePicker
                open={openReturn}
                onClose={() => setOpenReturn(false)}
                value={returnDate}
                disableOpenPicker
                onChange={(newValue) => {
                  onChangeReturn(newValue);
                  setOpenReturn(false);
                }}
                format="ddd, D"
                slotProps={{
                  textField: {
                    placeholder: "Return",
                    variant: "standard",
                    InputProps: {
                      disableUnderline: true,
                      startAdornment: (
                        <IconButton
                          onClick={() => setOpenReturn(true)}
                          size="small"
                        >
                          <CalendarTodayIcon fontSize="small" />
                        </IconButton>
                      ),
                    },
                    className: "text-sm w-[100px]",
                  },
                }}
              />
              <div className="flex">
                <IconButton
                  size="small"
                  onClick={() =>
                    onChangeReturn(
                      returnDate ? returnDate.subtract(1, "day") : null
                    )
                  }
                >
                  <ChevronLeftIcon fontSize="small" />
                </IconButton>
                <IconButton
                  size="small"
                  onClick={() =>
                    onChangeReturn(returnDate ? returnDate.add(1, "day") : null)
                  }
                >
                  <ChevronRightIcon fontSize="small" />
                </IconButton>
              </div>
            </div>
          </>
        )}
      </Box>
    </LocalizationProvider>
  );
};

export default DateRangeSelectBox;
