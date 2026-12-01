"use client";
import ProgramCard from "@/app/components/card/ProgramCard";
import Text from "@/app/components/ui/Text";
import { programsData } from "@/app/features/mock/ProgramCardData";
import { useState } from "react";

const Classes = () => {
  const [active, setActive] = useState();
  const data = [
    { name: "All" },
    { name: "oil Painting" },
    { name: "Drawing" },
    { name: "WaterColor" },
  ];
  return (
    <div>
      <Text size="heading" weight="bold" className="w-180 leading-15">
        Comprehensive Fine Art Curriculum
      </Text>
      <Text
        size="medium"
        weight="medium"
        color="secondary"
        className="max-w-2xl leading-relaxed"
      >
        Our multi-tiered atelier pathways are structured after the 19th-century
        French and Florentine studio systems. From fundamental Bargue drawing
        plates to master optical glazing and monumental portraiture, discover
        your studio discipline.
      </Text>

      <div className="flex p-2 gap-5 mt-5 mb-5 w-100 rounded-3xl bg-secondaryBackground">
        {data.map((item, index) => (
          <div
            className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
              index === 0
                ? "bg-[#1c1512] text-white border-[#1c1512]"
                : "bg-[#f0e8de] text-[#5e4e42] border-[#e2d6c7] hover:bg-[#e8decb]"
            }`}
            key={index}
          >
            {/* <Text size="small" color="primary"> */} {item.name}
            {/* </Text> */}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3  gap-8">
        {programsData.map((program) => (
          <ProgramCard key={program.id} {...program} />
        ))}
      </div>
    </div>
  );
};
export default Classes;
