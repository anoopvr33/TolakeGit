import "./style.css";

import {
  HBPremium,
  HBLuxury,
  HBDelux,
  HBFunctions,
  HBHoneyMoon,
  HBGetTogether,
  HBSeminar,
  HBFamily,
} from "../../../Data";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const HBDetailsTwo = () => {
  const { data } = useParams();
  const [Details, setDetails] = useState([]);

  useEffect(() => {
    if (data == "delux") {
      setDetails(HBDelux);
    } else if (data == "premium") {
      setDetails(HBPremium);
    } else if (data == "luxury") {
      setDetails(HBLuxury);
    } else if (data == "functions") {
      setDetails(HBFunctions);
    } else if (data == "family") {
      setDetails(HBFamily);
    } else if (data == "seminars") {
      setDetails(HBSeminar);
    } else if (data == "honeymoon") {
      setDetails(HBHoneyMoon);
    } else if (data == "getogether") {
      setDetails(HBGetTogether);
    }
  }, [Details, data]);

  return (
    <div className="hbd-2">
      <div className="hbd-2-2">
        {Details.slice(0, 4).map((item, index) => {
          return (
            <div key={index} className="hbd-2-1">
              <h2>{item.title}</h2>
              <p>{item.contents}</p>
            </div>
          );
        })}
      </div>
      <div className="hbd-2-2">
        {Details.slice(4).map((item, index) => {
          return (
            <div key={index} className="hbd-2-1">
              <h2>{item.title}</h2>
              <p>{item.contents}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HBDetailsTwo;

//  {
//     title: "Design and Architecture",
//     subTitle: [
//       {
//         sub1: "Traditional Aesthetics",
//         contents: [
//           {
//             sub2: "Kerala Style",
//             text: "Designed to reflect the traditional Kerala architecture, featuring elegant wooden exteriors and thatched roofs.",
//           },
//           {
//             sub2: "HandCraft Details",
//             text: "Designed to reflect the traditional Kerala architecture, featuring elegant wooden exteriors and thatched roofs.",
//           },
//         ],
//       },
//       {
//         sub1: "Modern Comfort",
//         contents: [
//           {
//             sub2: "Kerala Style",
//             text: "Designed to reflect the traditional Kerala architecture, featuring elegant wooden exteriors and thatched roofs.",
//           },
//           {
//             sub2: "HandCraft Details",
//             text: "Designed to reflect the traditional Kerala architecture, featuring elegant wooden exteriors and thatched roofs.",
//           },
//         ],
//       },
//     ],
//   },
