import React from "react";
import mlsBild1 from "../pictures/home/mls_plakat.jpg";
import mlsBild2 from "../pictures/home/mls_band.JPG";
import pic_cvjm1 from "../pictures/bands/cvjm1.jpg";
import pic_singkreis1 from "../pictures/home/Singkreis_Symbol.JPG";
import YoutubeEmbed from "./YoutubeEmbed";

function ProjectDetail3() {
  return (
    <div className="outer-wrapper">
      <div className="inner-wrapper">
        <div className="content py-2">
          <h1 className="mb-2 text-center">Musik zur Kirche - Termine</h1>

          <div className="bands-card-layout mt-2 p-1">
            <h1>10.1.2027</h1>
            <p>Gottesdienstbegleitung Christuskirche Mitteltal - 10.00Uhr</p>
          </div>
          <div className="bands-card-layout mt-2 p-1">
            <h1>31.1.27</h1>
            <p>CVJM-Band - Christuskirche Mitteltal - 10.00Uhr</p>
          </div>
          <div className="bands-card-layout mt-2 p-1">
            <h1>28.2.27</h1>
            <p>
              Gottesdienstbegleitung mit Singkreis - Kirche Obertal - 10.00Uhr
            </p>
          </div>
          <div className="bands-card-layout mt-2 p-1">
            <h1>25.03.27</h1>
            <p>
              Gottesdienstbegleitung mit Singkreis Christuskirche Mitteltal -
              19.30Uhr
            </p>
          </div>
          <div className="bands-card-layout mt-2 p-1">
            <h1>11.4.27</h1>
            <p>CVJM-Band - Christuskirche Mitteltal - 10.00Uhr</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetail3;
