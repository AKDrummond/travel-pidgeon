/**************************************************************
 * Class::  csc648-848-05 Spring 2025
 * Name:: Alexander Drummond
 *
 * Student IDs:: 921780909
 * GitHub-Name:: AKDrummond 
 * Project:: TravelPigeon
 *
 * File:: Teams.js
 *
 * Description:: The Teams page displays the team members that worked on this project.
 * 
 **************************************************************/
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Team.css";

import AboutLuca from "../images/AboutLuca.jpg";
import AboutEric from "../images/AboutEric.jpg";
import AboutKyle from "../images/AboutKyle.png";
import AboutAlexander from "../images/AboutAlexander.png";
import AboutLeonardo from "../images/AboutLeonardo.jpg";

const Team = () => {
  const [topLocation, setTopLocation] = useState(null);
  const [newestLocation, setNewestLocation] = useState(null);
  const language = localStorage.getItem("language") || "en";

  const teamMembers = [
    {
      name: "Luca J Morgan",
      bio:
        language === "gd"
          ? "Halò! Is mise oileanach aig SFSU le ùidh ann an leasachadh làn-stac, dealbhachadh agus leasachadh gheamannan. Is toil leam pròiseactan spòrsail agus daoine dìoghrasach a choinneachadh."
          : "Hello! I am a SFSU undergrad with passions in fullstack development, rendering, and game development. I enjoy working on fun projects and meeting passionate people.",
      img: AboutLuca,
    },
    {
      name: "Eric Wu",
      bio:
        language === "gd"
          ? "Tha mi diongmhalta mo cheum CS fhaighinn agus a bhith nam eòlaiche air tèarainteachd chibear. Tha mi a’ faighinn a-mach gu bheil e inntinneach agus riatanach san latha an-diugh."
          : "I am determined to get my CS degree and become a Cyber Security Specialist. I find it fascinating and essential for modern tech.",
      img: AboutEric,
    },
    {
      name: "Kyle Baixuan Cheng",
      bio:
        language === "gd"
          ? "Tha mi airson a bhith nam thidsear agus daoine òga a chuideachadh gus tuigse fhaighinn air CS agus prògramadh - chuidich e mi gu mòr."
          : "I aim to become a teacher and help future generations understand CS and programming—it has helped me both technically and personally.",
      img: AboutKyle,
    },
    {
      name: "Alexander Drummond",
      bio:
        language === "gd"
          ? "Is toil leam còdadh agus bidh mi an-còmhnaidh a’ feuchainn ri teicneòlasan ùra ionnsachadh. Is toil leam pròiseactan dùbhlanach a leudaicheas mo thuigse."
          : "I love coding and always seek to learn new tech. I enjoy challenging projects that expand my understanding and experience.",
      img: AboutAlexander,
    },
    {
      name: "Leonardo Marquez",
      bio:
        language === "gd"
          ? "Is e tèarainteachd chibear an raon as motha a tha gam ùrachadh. Is toil leam ionnsachadh mar a dhìonas mi an aghaidh ionnsaighean agus daoine eile a theagasg mar a dhìonas iad iad fhèin."
          : "My main interest is Cyber Security. I enjoy learning how to defend against attacks and teaching others to protect themselves.",
      img: AboutLeonardo,
    },
  ];

  useEffect(() => {
    axios.get("/api/search?type=location&keyword=").then((res) => {
      if (res.data.length >= 2) {
        setTopLocation(res.data[0]);
        setNewestLocation(res.data[1]);
      }
    });
  }, []);

  return (
    <div className="team-page">
      <div className="top-banner">
        <div
          className="half-box top-left"
          style={{ backgroundImage: `url(${topLocation?.media_url || ""})` }}
        >
          <span>Top Location</span>
        </div>
        <div
          className="half-box bottom-right"
          style={{ backgroundImage: `url(${newestLocation?.media_url || ""})` }}
        >
          <span>Newest Location</span>
        </div>
      </div>

      <div className="about-section">
        <h2>
          {language === "gd" ? "Mu dheidhinn an Sgioba" : "About The Team"}
        </h2>
        <p className="about-desc">
          {language === "gd"
            ? "Is sinne sgioba de dh’oileanaich dìoghrasach bho SFSU a tha speisealaichte ann an leasachadh làn-stac, tèarainteachd agus dealbhadh. Tha am pròiseact seo a’ sealltainn ar dealas ri ionnsachadh, co-obrachadh, agus buaidh san t-saoghal fhìor."
            : "We’re a team of passionate SFSU students specializing in fullstack dev, security, and design. This project reflects our dedication to learning, collaboration, and real-world impact."}
        </p>

        {teamMembers.map((member) => (
          <div className="team-card" key={member.name}>
            <img src={member.img} alt={member.name} className="team-pic" />
            <div className="team-text">
              <h3>{member.name}</h3>
              <p>{member.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
