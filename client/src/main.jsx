import { createRoot } from 'react-dom/client'
import Login from './components/Login/index.jsx'

function App() {
	return (
		<div className='App'>
			<Login />
		</div>
	)
}

const rootElement = document.getElementById('root')
const root = createRoot(rootElement)

root.render(<App />)
