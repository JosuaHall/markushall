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
            <h1>6.12.26</h1>
            <p>CVJM-Band - Christuskirche Mitteltal - 10.00Uhr</p>
          </div>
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
              Gottesdienstbegleitung mit Singkreis* - Kirche Obertal - 10.00Uhr
              (*Singkreis = siehe unten)
            </p>
          </div>
          <div className="bands-card-layout mt-2 p-1">
            <h1>25.03.2027</h1>
            <p>Gottesdienstbegleitung Christuskirche Mitteltal - 19.30Uhr</p>
          </div>
          <div className="bands-card-layout mt-2 p-1">
            <h1>11.4.27</h1>
            <p>CVJM-Band - Christuskirche Mitteltal - 10.00Uhr</p>
          </div>
          <br></br>
          <h1 className="mb-2 text-center">Singkreis - Info's</h1>
          <div className="text-left">
            Am 28.2.2027 startet der Singkreis der Verbundkirche Mitteltal -
            Obertal.
            <br></br>
            Jeder der Freude am Singen hat ist herzlich eingeladen. Mit
            folgendem Code kann jeder der Community unverbindlich beitreten,
            dort informieren wir über Termine und Lieder. Verlassen der
            Community ist natürlich jederzeit möglich. Der Singkreis wird den
            Gottesdienst in einfacher Form begleiten, die Lieder werden einmal
            kurz vorher vor jedem teilnehmenden Gottesdienst geprobt, es ist
            kein an- oder abmelden erforderlich, einfach kommen und mitsingen.
            <div className="">
              <img src={pic_singkreis1} className="project-card-image" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetail3;
