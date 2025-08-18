"use client";

import { Card, CardContent } from "@/components/ui/card";

const values = [
  {
    id: "01.",
    title: "Build",
    description:
      "Our success is first and foremost yours, and this is reflected in our attitude towards clients, partners and colleagues. Our ability to put ourselves in other people’s shoes is what helps us find a compromise between opposing viewpoints.",
  },
  {
    id: "02.",
    title: "Augment",
    description:
      "We pride ourselves on a relentless pursuit of excellence in everything we do. From ideation to execution, our team is dedicated to providing the highest quality digital solutions for our clients.",
  },
  {
    id: "03.",
    title: "Advise",
    description:
      "At Keiken Digital Solutions, we are driven by an unwavering passion for technology and innovation. Our enthusiastic team is committed to delivering cutting-edge digital solutions that empower businesses to thrive.",
  },
];

export default function WhatDefinesUs() {
  return (
    <section className="w-full border border-blue-500 p-6 md:p-12">
      <h2 className="text-sm tracking-widest text-gray-500 mb-8">
        WHAT DEFINES US!
      </h2>

      <div className="space-y-16">
        {values.map((item) => (
          <Card
            key={item.id}
            className="shadow-none border-0 flex justify-between items-start"
          >
            <CardContent className="p-0 flex-1">
              <h3 className="text-3xl font-semibold text-blue-500 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed max-w-xl">
                {item.description}
              </p>
            </CardContent>
            <span className="text-3xl font-light text-blue-500">{item.id}</span>
          </Card>
        ))}
      </div>
    </section>
  );
}
