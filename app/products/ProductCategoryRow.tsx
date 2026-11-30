import { Fragment, type ReactNode } from "react";

export function ProductCategoryRow({
	name,
	children,
}: {
	name: string;
	children?: ReactNode;
}) {
	return (
		<Fragment>
			<tr>
				<td colSpan={2}>
					<strong>{name}</strong>
				</td>
			</tr>
			{children}
		</Fragment>
	);
}
