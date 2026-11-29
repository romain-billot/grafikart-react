import type {Route} from "./+types/home";
import {Products} from "~/products/Products";
import {Timer} from "~/timer/Timer";


export function meta({}: Route.MetaArgs) {
	return [
		{title: "New React Router App"},
		{name: "description", content: "Welcome to React Router!"},
	];
}


export default function Home() {
	return <>
		{/*<Products/>*/}
		<Timer/>
	</>
}