import React, { useEffect, useState } from 'react';
import {cn} from '../lib/utils.js'
import { Sun, Moon } from 'lucide-react';
const ThemeTOGGLE = () => {
	const [isDarkMode, setIsDarkMode] = useState(false);

	useEffect(()=>{
		const storedTheme=localStorage.getItem('theme');
		if(storedTheme==='dark')
		{
			setIsDarkMode(true);
			document.documentElement.classList.add('dark');
		}
		else{
			setIsDarkMode(false);
			document.documentElement.classList.remove('dark');
			localStorage.setItem("theme","light");
		}
	})
	const toggleMode=()=>{
		if(isDarkMode)
		{
			setIsDarkMode(false);
			document.documentElement.classList.remove('dark');
			localStorage.setItem("theme","light");
		}
		else{
			document.documentElement.classList.add('dark');
			localStorage.setItem("theme","dark")
			setIsDarkMode(true);
		}
	}
	return (
		<div>
			<button
				className={cn("fixed max-sm:hidden top-5 right-5 z-50 inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-primary/10")}
				onClick={toggleMode}
				aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
				aria-pressed={isDarkMode}
			>
				{isDarkMode?<Sun className='h-6 w-6 text-yellow-600'/>:<Moon className='h-6 w-6 text-blue-600'/>}
			</button>
		</div>
	)
}

export default ThemeTOGGLE
