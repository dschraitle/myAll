/**
configurable menu which accepts a list of items, each with their own callback to be executed when the item is selected
*/

import Button from "pebble/button";

const defaultRowSkin = new Skin({ fill: ["white", "black"] });
const defaultRowStyle = new Style({
  font: "36px Gothic",
  color: ["black", "white"],
  horizontal: "left",
  left: 10
});

class MenuBehavior extends Behavior {
  onCreate(column, data) {
    this.items = data.items || [];
    this.onSelect = data.onSelect;
    this.selectedIndex = 0;

    this.buttons = new Button({
      types: ["up", "down", "select"],
      onPush: (down, type) => {
        if (!down || this.items.length === 0) return;

        if (type === "up" && this.selectedIndex > 0) {
          this.updateSelection(column, this.selectedIndex - 1);
        } else if (type === "down" && this.selectedIndex < this.items.length - 1) {
          this.updateSelection(column, this.selectedIndex + 1);
        } else if (type === "select" && this.onSelect) {
          this.onSelect(this.items[this.selectedIndex], this.selectedIndex);
        }
      }
    });
  }

  updateSelection(column, newIndex) {
    column.content(this.selectedIndex).state = 0;
    this.selectedIndex = newIndex;
    column.content(this.selectedIndex).state = 1;
  }

  onUndisplayed() {
    this.buttons?.close();
  }
}

export const Menu = Column.template($ => ({
  left: 0, right: 0, top: 0, bottom: 0,
  Behavior: MenuBehavior,
  contents: $.items.map((item, index) =>
    new Label(null, {
      left: 0, right: 0, height: 36,
      skin: $.rowSkin || defaultRowSkin,
      style: $.rowStyle || defaultRowStyle,
      state: index === 0 ? 1 : 0,
      string: item.text
    })
  )
}));



export class Item {
  constructor(text, onSelect) {
    this.text = text
    if(!!onSelect) {
      this.onSelect = onSelect
    }
  }
  
  onSelect() {
    console.log(`Selected ${this.text}`)
  }
}

