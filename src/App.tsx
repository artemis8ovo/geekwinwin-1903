import { useRoute } from './lib/router';
import { Home } from './pages/Home';
import { Success } from './pages/Success';

export default function App() {
  const route = useRoute();

  if (route.name === 'success') {
    return <Success id={route.id} />;
  }
  return <Home />;
}
