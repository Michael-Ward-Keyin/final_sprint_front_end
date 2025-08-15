import React from "react";

export default class PanelBoundary extends React.Component {
  constructor(p){ super(p); this.state = { hasError:false, error:null }; }
  static getDerivedStateFromError(error){ return { hasError:true, error }; }
  componentDidCatch(error, info){ console.error("[PanelBoundary]", error, info); }
  render(){
    if (this.state.hasError) {
      return (
        <div className="panel" style={{borderColor:"#f66"}}>
          <h2 style={{margin:0}}>Panel crashed</h2>
          <pre style={{whiteSpace:"pre-wrap"}}>{String(this.state.error)}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}
