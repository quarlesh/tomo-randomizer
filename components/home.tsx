"use client";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons/faCheck";
import logo from "../public/TomoRandomizer.png";
import Image from "next/image";
interface NameRecord {
  id: number;
  name: string;
  gender: string;
}

interface Personality {
  movement: number;
  speech: number;
  energy: number;
  thinking: number;
  overall: number;
}

interface Birthday {
  date: string;
  age: number;
}

export default function Home() {
  const data = require("../public/names.json");
  const records = data as NameRecord[];
  const [name, setName] = useState<string | null>(null);
  const [personality, setPersonality] = useState<Personality | null>(null);
  const [birthday, setBirthday] = useState<Birthday | null>(null);

  function getRandomInt(min: number, max: number): number {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function getSkewedInt(min: number, max: number, skew: number) {
    // skew > 1 favors low, skew < 1 favors high
    let num = Math.pow(Math.random(), skew);
    return Math.floor(num * (max - min + 1)) + min;
  }

  function calculateAge(birthDate: Date) {
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    // If today's month is before the birth month, OR if it's the
    // same month but today's date is before the birth date, subtract 1.
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  }

  function generateName(): void {
    const random = getRandomInt(1, 93889);
    const record = records.find((item) => item.id === random);
    setName(record?.name ?? "Name Not Found");
  }

  function generatePersonality(): void {
    const personality: Personality = {
      movement: getRandomInt(1, 8),
      speech: getRandomInt(1, 8),
      energy: getRandomInt(1, 8),
      thinking: getRandomInt(1, 8),
      overall: getRandomInt(1, 8),
    };
    setPersonality(personality);
  }

  function generateBirthday(): void {
    const ageInDays: number = getSkewedInt(0, 54750, 2);
    const today = new Date();
    const daysAgo = new Date(today.getTime() - ageInDays * 24 * 60 * 60 * 1000);
    const birthday: Birthday = {
      date: daysAgo.toLocaleDateString("en-US"),
      age: calculateAge(daysAgo),
    };
    setBirthday(birthday);
  }

  function generateMii(): void {
    generateName();
    generatePersonality();
    generateBirthday();
  }

  return (
    <div>
      <div className="flex flex-col items-center font-VarelaRound">
        <Image
          src={logo}
          alt="TLLD Randomizer Logo"
          height={300}
          loading="eager"
        />
        <div className="bg-background text-darktext rounded-xl p-4 sm:w-8/10 w-9/10 flex flex-col items-center">
          <div className="font-bold text-lg">Name: {name}</div>
          <div className="font-bold text-lg">
            Birthday: {birthday?.date} Age: {birthday?.age}
          </div>
          <div className="bg-container flex flex-row gap-2 sm:gap-3 p-1 sm:p-3 m-1 rounded-xl md:w-99/100 lg:w-1/2 w-99/100 items-center">
            <div className="font-bold sm:pr-15">Movement</div> Slow
            <div className="grid grid-cols-8 sm:gap-2 gap-3 text-lighttext sm:text-base text-xs">
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.movement == 1 ? "bg-checked" : "bg-one"}`}
              >
                {personality?.movement == 1 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.movement == 2 ? "bg-checked" : "bg-two"}`}
              >
                {personality?.movement == 2 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.movement == 3 ? "bg-checked" : "bg-three"}`}
              >
                {personality?.movement == 3 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.movement == 4 ? "bg-checked" : "bg-four"}`}
              >
                {personality?.movement == 4 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.movement == 5 ? "bg-checked" : "bg-five"}`}
              >
                {personality?.movement == 5 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.movement == 6 ? "bg-checked" : "bg-six"}`}
              >
                {personality?.movement == 6 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.movement == 7 ? "bg-checked" : "bg-seven"}`}
              >
                {personality?.movement == 7 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.movement == 8 ? "bg-checked" : "bg-eight"}`}
              >
                {personality?.movement == 8 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
            </div>
            Quick
          </div>
          <div className="bg-container flex flex-row gap-2 sm:gap-3 p-1 sm:p-3 m-1 rounded-xl md:w-99/100 lg:w-1/2 w-99/100 items-center">
            <div className="font-bold sm:pr-15">Speech</div> Polite
            <div className="grid grid-cols-8 sm:gap-2 gap-3 text-lighttext sm:text-base text-xs">
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.speech == 1 ? "bg-checked" : "bg-one"}`}
              >
                {personality?.speech == 1 && <FontAwesomeIcon icon={faCheck} />}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.speech == 2 ? "bg-checked" : "bg-two"}`}
              >
                {personality?.speech == 2 && <FontAwesomeIcon icon={faCheck} />}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.speech == 3 ? "bg-checked" : "bg-three"}`}
              >
                {personality?.speech == 3 && <FontAwesomeIcon icon={faCheck} />}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.speech == 4 ? "bg-checked" : "bg-four"}`}
              >
                {personality?.speech == 4 && <FontAwesomeIcon icon={faCheck} />}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.speech == 5 ? "bg-checked" : "bg-five"}`}
              >
                {personality?.speech == 5 && <FontAwesomeIcon icon={faCheck} />}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.speech == 6 ? "bg-checked" : "bg-six"}`}
              >
                {personality?.speech == 6 && <FontAwesomeIcon icon={faCheck} />}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.speech == 7 ? "bg-checked" : "bg-seven"}`}
              >
                {personality?.speech == 7 && <FontAwesomeIcon icon={faCheck} />}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.speech == 8 ? "bg-checked" : "bg-eight"}`}
              >
                {personality?.speech == 8 && <FontAwesomeIcon icon={faCheck} />}
              </div>
            </div>
            Honest
          </div>
          <div className="bg-container flex flex-row gap-2 sm:gap-3 p-1 sm:p-3 m-1 rounded-xl md:w-99/100 lg:w-1/2 w-99/100 items-center">
            <div className="font-bold sm:pr-15">Energy</div> Flat
            <div className="grid grid-cols-8 sm:gap-2 gap-3 text-lighttext sm:text-base text-xs">
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.energy == 1 ? "bg-checked" : "bg-one"}`}
              >
                {personality?.energy == 1 && <FontAwesomeIcon icon={faCheck} />}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.energy == 2 ? "bg-checked" : "bg-two"}`}
              >
                {personality?.energy == 2 && <FontAwesomeIcon icon={faCheck} />}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.energy == 3 ? "bg-checked" : "bg-three"}`}
              >
                {personality?.energy == 3 && <FontAwesomeIcon icon={faCheck} />}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.energy == 4 ? "bg-checked" : "bg-four"}`}
              >
                {personality?.energy == 4 && <FontAwesomeIcon icon={faCheck} />}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.energy == 5 ? "bg-checked" : "bg-five"}`}
              >
                {personality?.energy == 5 && <FontAwesomeIcon icon={faCheck} />}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.energy == 6 ? "bg-checked" : "bg-six"}`}
              >
                {personality?.energy == 6 && <FontAwesomeIcon icon={faCheck} />}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.energy == 7 ? "bg-checked" : "bg-seven"}`}
              >
                {personality?.energy == 7 && <FontAwesomeIcon icon={faCheck} />}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.energy == 8 ? "bg-checked" : "bg-eight"}`}
              >
                {personality?.energy == 8 && <FontAwesomeIcon icon={faCheck} />}
              </div>
            </div>
            Varied
          </div>
          <div className="bg-container flex flex-row gap-2 sm:gap-3 p-1 sm:p-3 m-1 rounded-xl md:w-99/100 lg:w-1/2 w-99/100 items-center">
            <div className="font-bold sm:pr-15">Thinking</div> Serious
            <div className="grid grid-cols-8 sm:gap-2 gap-3 text-lighttext sm:text-base text-xs">
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.thinking == 1 ? "bg-checked" : "bg-one"}`}
              >
                {personality?.thinking == 1 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.thinking == 2 ? "bg-checked" : "bg-two"}`}
              >
                {personality?.thinking == 2 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.thinking == 3 ? "bg-checked" : "bg-three"}`}
              >
                {personality?.thinking == 3 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.thinking == 4 ? "bg-checked" : "bg-four"}`}
              >
                {personality?.thinking == 4 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.thinking == 5 ? "bg-checked" : "bg-five"}`}
              >
                {personality?.thinking == 5 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.thinking == 6 ? "bg-checked" : "bg-six"}`}
              >
                {personality?.thinking == 6 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.thinking == 7 ? "bg-checked" : "bg-seven"}`}
              >
                {personality?.thinking == 7 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.thinking == 8 ? "bg-checked" : "bg-eight"}`}
              >
                {personality?.thinking == 8 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
            </div>
            Chill
          </div>
          <div className="bg-container flex flex-row gap-2 sm:gap-3 p-1 sm:p-3 m-1 rounded-xl md:w-99/100 lg:w-1/2 w-99/100 items-center">
            <div className="font-bold sm:pr-15">Overall</div> Normal
            <div className="grid grid-cols-8 sm:gap-2 gap-3 text-lighttext sm:text-base text-xs">
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.overall == 1 ? "bg-checked" : "bg-one"}`}
              >
                {personality?.overall == 1 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.overall == 2 ? "bg-checked" : "bg-two"}`}
              >
                {personality?.overall == 2 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.overall == 3 ? "bg-checked" : "bg-three"}`}
              >
                {personality?.overall == 3 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.overall == 4 ? "bg-checked" : "bg-four"}`}
              >
                {personality?.overall == 4 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.overall == 5 ? "bg-checked" : "bg-five"}`}
              >
                {personality?.overall == 5 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.overall == 6 ? "bg-checked" : "bg-six"}`}
              >
                {personality?.overall == 6 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.overall == 7 ? "bg-checked" : "bg-seven"}`}
              >
                {personality?.overall == 7 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
              <div
                className={`rounded-sm sm:w-5 w-4 sm:h-5 h-4 aspect-square ${personality?.overall == 8 ? "bg-checked" : "bg-eight"}`}
              >
                {personality?.overall == 8 && (
                  <FontAwesomeIcon icon={faCheck} />
                )}
              </div>
            </div>
            Quirky
          </div>
          <button
            className="rounded-full font-bold p-2 m-4 bg-button text-lighttext"
            onClick={generateMii}
          >
            Generate New Mii
          </button>
        </div>
      </div>
    </div>
  );
}
