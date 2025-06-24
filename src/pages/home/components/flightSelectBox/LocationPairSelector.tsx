import type { GroupedLocationOption } from "@globalComponents/groupedLocationSelectBox";
import GroupedLocationSelectBox from "@globalComponents/groupedLocationSelectBox";
import CircleOutlinedIcon from "@mui/icons-material/CircleOutlined";
import RoomOutlinedIcon from "@mui/icons-material/RoomOutlined";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";

interface Props {
  from: string;
  to: string;
  onChangeFrom: (val: string) => void;
  onChangeTo: (val: string) => void;
  optionsFrom: GroupedLocationOption[];
  optionsTo: GroupedLocationOption[];
  onSearchFrom?: (val: string) => void;
  onSearchTo?: (val: string) => void;
}

const LocationPairSelector: React.FC<Props> = ({
  from,
  to,
  onChangeFrom,
  onChangeTo,
  optionsFrom,
  optionsTo,
  onSearchFrom,
  onSearchTo,
}) => {
  return (
    <div className="relative grid grid-cols-2 w-full gap-x-2 ">
      {/* From location */}
      <div>
        <GroupedLocationSelectBox
          value={from}
          onChange={onChangeFrom}
          onSearch={onSearchFrom}
          options={optionsFrom}
          prefixIcon={<CircleOutlinedIcon fontSize="small" />}
        />
      </div>

      {/* Swap icon  */}
      <div className="absolute left-[50%] -translate-x-[50%] z-10 h-full flex items-center">
        <div className="h-10 w-10 border-l border-r border-gray-300 rounded-full flex items-center justify-center bg-white">
          <SwapHorizIcon fontSize="small" />
        </div>
      </div>

      {/* To location */}
      <div>
        <GroupedLocationSelectBox
          value={to}
          onChange={onChangeTo}
          onSearch={onSearchTo}
          options={optionsTo}
          prefixIcon={<RoomOutlinedIcon fontSize="small" />}
        />
      </div>
    </div>
  );
};

export default LocationPairSelector;
