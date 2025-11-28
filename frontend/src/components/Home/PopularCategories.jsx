import React from "react";
import {
  MdOutlineDesignServices,
  MdOutlineWebhook,
  MdAccountBalance,
  MdOutlineAnimation,
} from "react-icons/md";
import { TbAppsFilled } from "react-icons/tb";
import { FaReact } from "react-icons/fa";
import { GiArtificialIntelligence } from "react-icons/gi";
import { IoGameController } from "react-icons/io5";

import { Card } from "../ui/card";
import { Badge } from "../ui/badge";

const categories = [
  {
    id: 1,
    title: "Graphics & Design",
    subTitle: "305 open roles",
    icon: MdOutlineDesignServices,
  },
  {
    id: 2,
    title: "Mobile App Development",
    subTitle: "500 open roles",
    icon: TbAppsFilled,
  },
  {
    id: 3,
    title: "Frontend Engineering",
    subTitle: "200 open roles",
    icon: MdOutlineWebhook,
  },
  {
    id: 4,
    title: "MERN Stack",
    subTitle: "1,000+ open roles",
    icon: FaReact,
  },
  {
    id: 5,
    title: "Finance & Ops",
    subTitle: "150 open roles",
    icon: MdAccountBalance,
  },
  {
    id: 6,
    title: "Artificial Intelligence",
    subTitle: "867 open roles",
    icon: GiArtificialIntelligence,
  },
  {
    id: 7,
    title: "Motion & Video",
    subTitle: "50 open roles",
    icon: MdOutlineAnimation,
  },
  {
    id: 8,
    title: "Game Development",
    subTitle: "80 open roles",
    icon: IoGameController,
  },
];

const PopularCategories = () => {
  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-300">
            Popular categories
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">
            Discover work in every craft
          </h2>
        </div>
        <Badge variant="neutral" className="w-max dark:bg-slate-800 dark:text-slate-200">
          Updated daily
        </Badge>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map(({ id, title, subTitle, icon: Icon }) => (
          <Card
            key={id}
            className="flex h-full flex-col gap-4 rounded-2xl border border-slate-100 p-5 dark:border-slate-800 dark:bg-slate-900/60"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-lg font-semibold text-slate-900 dark:text-white">{title}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{subTitle}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default PopularCategories;
