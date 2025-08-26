import React, { Component } from "react";

type State = {
  isDarkMode: boolean;
};

export default class Ex06 extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      isDarkMode: false,
    };
  }

  toggleTheme = () => {
    this.setState((prevState) => ({
      isDarkMode: !prevState.isDarkMode,
    }));
  };

  render() {
    const { isDarkMode } = this.state;

    const themeStyle: React.CSSProperties = {
      backgroundColor: isDarkMode ? "#222" : "#fff",
      color: isDarkMode ? "#fff" : "#000",
      padding: "20px",
      minHeight: "100vh",
      transition: "all 0.3s ease",
    };

    return (
      <div style={themeStyle}>
        <h2>
          {isDarkMode
            ? "🌙 Chế độ Tối đang bật"
            : "☀️ Chế độ Sáng đang bật"}
        </h2>
        <button onClick={this.toggleTheme}>
          Chuyển theme
        </button>
      </div>
    );
  }
}
