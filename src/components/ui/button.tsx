import {cva,type VariantProps} from "class-variance-authority";import {clsx} from "clsx";import {twMerge} from "tailwind-merge";import type {ButtonHTMLAttributes} from "react";
const styles=cva("inline-flex min-h-11 items-center justify-center rounded-lg px-5 font-semibold transition active:scale-[.98] disabled:cursor-progress disabled:opacity-60",
{variants:{variant:{default:"bg-cobalt text-white hover:bg-ink",outline:"border border-line bg-white hover:border-ink"}},defaultVariants:{variant:"default"}});
export const Button=({className,variant,...p}:ButtonHTMLAttributes<HTMLButtonElement>&VariantProps<typeof styles>)=><button className={twMerge(clsx(styles({variant}),className))} {...p}/>;
