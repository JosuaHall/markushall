import React from "react";
import pic38_mukis_markus2 from "../pictures/Gallery/pic151_mh_mukis.jpg";
import pic_singkreis1 from "../pictures/home/Singkreis_Symbol.JPG";
import YoutubeEmbed from "./YoutubeEmbed";

function ProjectDetail2() {
  return (
    <div className="outer-wrapper">
      <div className="inner-wrapper">
        <div className="content py-2">
          <h1 className="mb-2 text-center">Singkreis VK-Mitteltal/Obertal</h1>
          <div className="text-left">
            Am 28.2.2027 startet der Singkreis der Verbundkirche Mitteltal -
            Obertal.
            <br></br>
            Jeder der Freude am Singen hat ist herzlich eingeladen. Mit
            folgendem Code kann jeder der Community unverbindlich beitreten,
            dort informieren wir, wie auch hier auf dieser Seite, über Termine
            und Lieder. Verlassen der Community ist natürlich jederzeit möglich.
            Der Singkreis wird den Gottesdienst in einfacher Form begleiten, die
            Lieder werden einmal kurz vorher vor jedem teilnehmenden
            Gottesdienst geprobt, es ist kein an- oder abmelden erforderlich,
            einfach kommen und mitsingen.
            <div className="">
              <img src={pic_singkreis1} className="project-card-image" alt="" />
            </div>
          </div>
          <h1 className="mb-2 text-center">erste Termine</h1>
          <div className="bands-card-layout mt-2 p-1">
            <h1>28.2.27</h1>
            <p>Kirche Obertal - 10.00Uhr</p>
            <br></br>Probe/Einsingen ist am 27.2. um 16.00Uhr in der Kirche in
            Obertal. Die Lieder stehen noch nicht fest!
          </div>
        </div>
        <div className="bands-card-layout mt-2 p-1">
          <h1>25.03.27</h1>
          <p>Christuskirche Mitteltal - 19.30Uhr</p>
          <br></br>die Lieder stehen noch nicht fest!
        </div>
      </div>
    </div>
  );
}

export default ProjectDetail2;
