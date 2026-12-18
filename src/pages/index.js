"use client";
import Services from "@/components/Services";
import Landing from "../components/Landing";
import Doctors from "@/components/Doctors";
import Feedback from "@/components/Feedback";

export default function Home() {
  return (
    <>
      <Landing />
      <Services />
      <Doctors />
      <Feedback />
    </>
  );
}
