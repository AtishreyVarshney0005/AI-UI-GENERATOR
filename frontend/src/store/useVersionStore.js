import { useState } from "react";



export default function useVersionStore() {
  const [versions, setVersions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);

  
  const addVersion = (version) => {
    const updated = [...versions, version];
    setVersions(updated);
    setCurrentIndex(updated.length - 1);
  };

  
  const rollbackTo = (index) => {
    setCurrentIndex(index);
  };

  
  const currentVersion =
    currentIndex >= 0 ? versions[currentIndex] : null;

  return {
    versions,
    currentVersion,
    currentIndex,
    addVersion,
    rollbackTo
  };
}