import React from 'react';

export default class Labelln extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      value: props.text,
    };
  }

  render() {
    return (
      <>
        {this.state.value}
        <br />
      </>
    );
  }
}
