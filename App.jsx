import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import CharacterCounter from './components/CharacterCounter';
import ProductQuantity from './components/ProductPrice';
import FavoriteColorPicker from './components/ColorPicker';
import UserProfileCard from './components/UserProfileCard';
import FeedbackCollector from './components/FeedbackCollector';

function App() {

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">🌸 React Mini Projects 🌸</h1>

      <div className="card">
        <CharacterCounter />
      </div>

      <hr />

      <div className="card">
        <ProductQuantity />
      </div>

      <hr />

      <div className="card">
        <FavoriteColorPicker />
      </div>

      <hr />

      <div className="card">
        <UserProfileCard />
      </div>

      <hr />

      <div className="card">
        <FeedbackCollector />
      </div>

      <hr />
    </div>
  );

}

export default App;