"use client";

import Image from "next/image";
import "yet-another-react-lightbox/plugins/thumbnails.css";

import LiteYouTubeEmbed from "react-lite-youtube-embed";
import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css";

import { Gallery } from "@/components/Gallery/Gallery";
import { MyImages } from "@/lib/images";
import Accordion from "@/components/Accordion";

import GitHubIcon from "@/components/icons/GitHubIcon";
import WikipediaIcon from "@/components/icons/WikipediaIcon";

import React from "react";

// am scris poezii, inclusiv optimiste, în exportul de pe Facebook și silviubogan.com

export function MyHome({ images }: { images: MyImages }) {
  return (
    <main>
      <p>
        Lucrez cu VS Code, Git, GitHub, React, Next.js, TypeScript, HTML, CSS,
        Node.js, P/NPM, Volto.{" "}
        <small>(În trecut cu foarte multe altele.)</small>
      </p>
      <p>
        Pe{" "}
        <a href="https://www.github.com/silviubogan">
          <GitHubIcon label="GitHub" />
        </a>{" "}
        am unele depozite interesante și contribuții.
      </p>
      <section>
        <p>Clic aici pentru a mă susține pe Patreon:</p>
        <div className="patreon-link">
          <a href="https://patreon.com/SilviuBogan?utm_medium=unknown&utm_source=join_link&utm_campaign=creatorshare_creator&utm_content=copyLink">
            <Image
              src="https://i.imgur.com/hL5qxJN.png"
              alt="Imagine cu link către pagina mea Patreon"
              width={1200 / 3.5}
              height={630 / 3.5}
              style={{
                display: "block",
                marginLeft: "auto",
                marginRight: "auto",
                height: "auto",
                maxWidth: "100%",
              }}
            />
          </a>
        </div>
      </section>
      <p>Portofoliu parțial:</p>
      <Accordion
        items={[
          {
            heading: "Am tradus din engleză în română",
            content: (
              <ol>
                <li>
                  <a href="https://wiki.manjaro.org/index.php/Main_Page/ro">
                    pagina de start a Wiki-ului Linux Manjaro
                  </a>
                </li>
                <li>
                  <a href="https://wiki.manjaro.org/index.php/Manjaro/ro">
                    https://wiki.manjaro.org/index.php/Manjaro/ro
                  </a>
                </li>
                <li>
                  <a href="https://wiki.manjaro.org/index.php/About_Manjaro/ro">
                    https://wiki.manjaro.org/index.php/About_Manjaro/ro
                  </a>
                </li>
              </ol>
            ),
          },
          {
            heading: "Am postat pe blogurile",
            content: (
              <ul>
                <li>
                  <a href="https://calealinux.wordpress.com">
                    https://calealinux.wordpress.com
                  </a>
                </li>
                <li>
                  <a href="https://silviubogan.blogspot.com">
                    https://silviubogan.blogspot.com
                  </a>
                </li>
              </ul>
            ),
          },
          {
            heading: "Am adunat scor pe StackExchange (mai ales StackOverflow)",
            content: (
              <a href="https://stackexchange.com/users/94724">
                <Image
                  src="https://stackexchange.com/users/flair/94724.png"
                  width="208"
                  height="58"
                  alt="profile for silviubogan on Stack Exchange, a network of free, community-driven Q&amp;A sites"
                  title="profile for silviubogan on Stack Exchange, a network of free, community-driven Q&amp;A sites"
                />
              </a>
            ),
          },
          {
            heading: "Am realizat filme pe YouTube",
            content: (
              <ol>
                <li>
                  Controlul versiunilor cu Git (teorie)
                  <LiteYouTubeEmbed
                    id="EWXL0Xjh0P0"
                    title="Controlul versiunilor cu Git (teorie)"
                  />
                </li>
                <li>
                  Început de proiect Turnurile din Hanoi în Unity
                  <LiteYouTubeEmbed
                    id="itq3OVe3pqs"
                    title="Început de proiect Turnurile din Hanoi în Unity"
                  />
                </li>
                <li>
                  Truc pentru a scrie repede mesajele de commit Git
                  <LiteYouTubeEmbed
                    id="gioabeN6O4A"
                    title="Truc pentru a scrie repede mesajele de commit Git"
                  />
                </li>
                <li>
                  Câteva minute despre NPM
                  <LiteYouTubeEmbed
                    id="EYhT94V9Kas"
                    title="Câteva minute despre NPM"
                  />
                </li>
                <li>
                  Versuri recitate: Poezie picată din Cer
                  <LiteYouTubeEmbed
                    id="rNs7LWg2wdc"
                    title="Poezie picată din Cer"
                  />
                </li>
                <li>
                  Introducere în CodeSandbox, prototip
                  <LiteYouTubeEmbed
                    id="w24QZSyYNmE"
                    title="WIP Video 20.12.2020 (primul din 2021)"
                  />
                </li>
                <li>
                  Tutorial Unity pentru crearea unui ecran cu numărătoare
                  inversă
                  <LiteYouTubeEmbed
                    id="vio7nzu0sBg"
                    title="Tutorial Unity pentru crearea unui ecran cu numărătoare inversă"
                  />
                </li>
                <li>
                  Tutorial Unity pentru crearea unui indicator de sănătate
                  <LiteYouTubeEmbed
                    id="Zdz6NFnfFwA"
                    title="Tutorial Unity pentru crearea unui indicator de sănătate"
                  />
                </li>
                <li>
                  Tutorial Unity pentru crearea unei animații de glisare
                  <LiteYouTubeEmbed
                    id="L3ePQSttC2s"
                    title="Tutorial Unity pentru crearea unei animații de glisare"
                  />
                </li>
                <li>
                  Scurt video de prezentare a unui prototip de gestionar de
                  fișiere bazat pe Qt (Qt Widgets)
                  <LiteYouTubeEmbed
                    id="fuwDizAz6j0"
                    title="qt-file-manager 2017 08 26 01 12 19"
                  />
                </li>
                <li>
                  Analiza aplicației Weather pe Windows 10 (25.09.2016)
                  <LiteYouTubeEmbed
                    id="CmmkqpDIs0M"
                    title="Analiza aplicației Weather pe Windows 10 (25.09.2016)"
                  />
                </li>
              </ol>
            ),
          },
          {
            heading:
              "Am realizat în Electron un program testat pe Linux și Windows care pune " +
              "periodic utilizatorul să facă click pentru a continua, evitând orbecăirea",
            content: (
              <React.Fragment>
                <p>
                  GitHub:{" "}
                  <a href="https://github.com/silviubogan/reminder-to-see">
                    <GitHubIcon label="reminder-to-see" />
                  </a>
                </p>
                <Gallery images={images.screenshot} />
              </React.Fragment>
            ),
          },
          {
            heading:
              "Am realizat în WPF un joc educațional de tip blocuri de memorie",
            content: <Gallery images={images.pozeJoc} />,
          },
          {
            heading: "Am realizat în WPF un joc educațional de tip snake",
            content: <Gallery images={images.pozeJocSnake} />,
          },
          {
            heading: "Am realizat desene manuale",
            content: <Gallery images={images.deseneManuale} />,
          },
          {
            heading: "Am realizat desene digitale",
            content: <Gallery images={images.deseneDigitaleOriginale} />,
          },
          {
            heading: "Am realizat poze",
            content: <Gallery images={images.poze} />,
          },
          {
            heading: "Am realizat grafică în GIMP",
            content: <Gallery images={images.graficăÎnGimp} />,
          },
          {
            heading: "Am realizat teme WordPress",
            content: <Gallery images={images.temeWordPress} />,
          },
          {
            heading: "și câteva site-uri pentru o afacere",
            content: <Gallery images={images.afacereWordPress} />,
          },
          {
            heading: "Am realizat artă CSS",
            content: <Gallery images={images.artăCss} />,
          },
          {
            heading: "Am realizat artă",
            content: <Gallery images={images.artă} />,
          },
          {
            heading: "Pentru realizări am primit diplome, de exemplu",
            content: <Gallery images={images.diplome} />,
          },
          {
            heading: "Am realizat postări pe blogul vechi",
            content: <Gallery images={images.articoleBlogVechi} />,
          },
          {
            heading: "Am realizat cover-uri la melodii",
            content: (
              <React.Fragment>
                <p>Vama Veche - Epilog (cover)</p>
                <LiteYouTubeEmbed
                  id="YOHbc14l54c"
                  title="Vama Veche - Epilog (cover)"
                />
              </React.Fragment>
            ),
          },
          {
            heading: "Am realizat contribuții la Wikipedia română",
            content: (
              <p>
                Vedeți profilul meu ro.wikipedia.org aici:{" "}
                <a href="https://ro.wikipedia.org/wiki/Utilizator:Silviubogan">
                  <WikipediaIcon label="Utilizator:Silviubogan" />
                </a>
              </p>
            ),
          },
          {
            heading: "Am fost angajat de 3 ori",
            content: <p>Primele 2 firme au fost: jillix, EDW.</p>,
          },
        ]}
      />
    </main>
  );
}
