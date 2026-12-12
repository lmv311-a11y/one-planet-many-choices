import scenes from "../data/scenes";
import Scenario from "./Scenario";
import Animal from "./Animal";
import animalDetails from "../data/animal-info";
import wasteImages from "../data/waste-info";
import RecycleWaste from "./Recycle";
import MyForm from "./Feedback";
import { useState } from "react";

const Story = () => {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);

  const [wasteList, setWasteList] = useState(wasteImages);

  const isLastScene = scenes.length - 1 === currentSceneIndex;
  const isFirstScene = currentSceneIndex === 0;

  const [selectedAnimal, setSelectedAnimal] = useState(null);

  const isYesButton = [1, 2].includes(currentSceneIndex);
  const changeButtonName = isYesButton ? "Yes" : "Next";

  function closingCard() {
    setSelectedAnimal(null);
  }

  function goToNextStory(indexOfStory) {
    if (scenes.length - 1 > indexOfStory) {
      setCurrentSceneIndex(indexOfStory + 1);
    }
  }

  function goToPreviousStory(indexOfStory) {
    if (indexOfStory > 0) {
      setCurrentSceneIndex(indexOfStory - 1);
    }
  }


 // used filter to remove the trash items form the list  
  function handleDelete(idToDelete) {
    const updateWasteList = wasteList.filter(
      (waste) => waste.id !== idToDelete,
    );
    setWasteList(updateWasteList);
  }

  return (
    <div>
      <div className="narration-layout">
        <div className="collage-container">
          <div className="forest-container">
            {currentSceneIndex >= 0 && (
              <img
                className="forest-image"
                src={scenes[0].image}
                alt="forest and animals illustration"
              />
            )}
            <img
              className="owl-image"
              src={animalDetails[0].image}
              alt="owl image"
              onClick={() => setSelectedAnimal(animalDetails[0])}
            />

            <img
              className="raccoon-image"
              src={animalDetails[1].image}
              alt="raccoon image"
              onClick={() => setSelectedAnimal(animalDetails[1])}
            />

            <img
              className="squirrel-image"
              src={animalDetails[2].image}
              alt="squirrel image"
              onClick={() => setSelectedAnimal(animalDetails[2])}
            />
          </div>

          <div className="recycle-container">
            {currentSceneIndex >= 5 && (
              <img
                className="littering-scene"
                src={scenes[5].image}
                alt="littering illustration"
              />
            )}
            {/* Render waste items using map(). Clicking an item calls handleDelete, which filters from state. */}
            {currentSceneIndex === 6 && (
              <ul className="deleteWaste-container">
                {wasteList.map((wasteImage) => (
                  <RecycleWaste
                    key={wasteImage.id}
                    image={wasteImage.image}
                    id={wasteImage.id}
                    name={wasteImage.name}
                    onDelete={handleDelete}
                  />
                ))}
              </ul>
            )}
            c
          </div>
            {/* Display the seleted animal's information card when clicked and pass the details as props */}
          {selectedAnimal !== null && (
            <Animal
              name={selectedAnimal.name}
              image={selectedAnimal.image}
              alt={selectedAnimal.alt}
              description={selectedAnimal.description}
              onClose={closingCard}
            />
          )}

          {/* Use map() to display the story images as the narration progresses, excluding 5 and 6 because they are handle seperatly  */}
          {scenes.map(
            (illustration, index) =>
              index >= 2 &&
              index !== 5 &&
              index !== 6 &&
              index <= currentSceneIndex && (
                <img
                  className={illustration.className}
                  key={index}
                  src={illustration.image}
                  alt={illustration.alt}
                />
              ),
          )}
        </div>

        <div className="narration-button-container">
          {isLastScene && <MyForm />}
          {!isLastScene && <Scenario story={scenes[currentSceneIndex].story} />}

          {/* Dispaly the Yes button when the current scene is 1 or 2  instead of Next */}
          {isYesButton && (
            <button
              className="yes-button"
              onClick={() => goToNextStory(currentSceneIndex)}
              disabled={isLastScene}
            >
              {changeButtonName}
            </button>
          )}
        </div>
      </div>

      <div className="story-button-container">
        <button
          className="previous-button"
          onClick={() => goToPreviousStory(currentSceneIndex)}
          disabled={isFirstScene}
        >
          Previous
        </button>
        {!isYesButton && (
          <button
            className="next-button"
            onClick={() => goToNextStory(currentSceneIndex)}
            disabled={isLastScene}
          >
            {changeButtonName}
          </button>
        )}
      </div>
    </div>
  );
};

export default Story;
