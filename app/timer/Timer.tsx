import {useEffect, useState} from "react";
import {Input} from "~/components/Input";

export function Timer() {
	const [duration, setDuration] = useState(5)
	const [secondsLeft, setSecondsLeft] = useState(duration)

	const handleChange = (v:number) => {
		setDuration(v)
		setSecondsLeft(v)
	}

	useEffect(() => {
		handleChange(duration)

		const timer = setInterval(() => {
			setSecondsLeft((v) => {
				if (v <= 0) {
					clearInterval(timer)
					return 0
				}
				return v - 1
			})
		}, 1000)

		return () => {
			clearInterval(timer)
		}
	}, [duration])

	return <div className="container my-3 space-y-2">
		<Input
			value={String(duration)}
			onChange={(value) => setDuration(Number(value))}
			placeholder="Timer..."
		/>
		<p>
			Décompte : {secondsLeft}
		</p>
	</div>
}