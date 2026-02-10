import "./styles.css";
import json from "./list.json";
import { Children, useState } from "react";

const List = ({ list, addFolder }: any) => {
  const [isOpen, setIsOpen] = useState<any>({});
  return (
    <div>
      {list.map((item: any) => {
        return (
          <div className="listItem" key={item.id}>
            <span style={{ alignItems: "center" }}>
              {item.isFolder && (
                <img
                  alt="folder"
                  className="folderIcon"
                  onClick={() =>
                    setIsOpen((prev: any) => ({
                      ...prev,
                      [item.name]: !prev[item.name],
                    }))
                  }
                  src="https://www.creativefabrica.com/wp-content/uploads/2021/08/06/1628232359/Folder-icon-580x386.jpg"
                />
              )}
              {item.name}

              {item.isFolder && (
                <span>
                  <img
                    alt="add"
                    className="addIcon"
                    onClick={() => addFolder(item.id)}
                    src="https://cdn-icons-png.flaticon.com/512/992/992651.png"
                  />
                </span>
              )}
            </span>
            <div style={{ marginLeft: "10px" }}>
              {item.children && isOpen[item.name] && (
                <List list={item.children} addFolder={addFolder} />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default function App() {
  const [data, setData] = useState(json);

  const handleAddFolder = (idToAdd: any) => {
    let newFolder = "New Folder";

    const updateTree = (list: any) => {
      return list.map((node: any) => {
        if (node.id === idToAdd) {
          return {
            ...node,
            children: [
              ...node.children,
              {
                id: Math.random(),
                name: newFolder,
                isFolder: true,
                children: [],
              },
            ],
          };
        }
        if (node.children) {
          return { ...node, children: updateTree(node.children) };
        }
        return node;
      });
    };

    setData((prev: any) => updateTree(prev));
  };

  console.log(data);

  return (
    <div className="App">
      <h1>File Explorer</h1>
      <List list={data} addFolder={handleAddFolder} />
    </div>
  );
}
