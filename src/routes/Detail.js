import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

class Detail extends React.Component {
  componentDidMount() {
    const { location, navigate } = this.props;
    if (!location.state) {
      navigate('/');
    }
  }

  render() {
  const { location } = this.props;
  if (!location.state) {
    return null; // 혹은 로딩 표시
  }
    return <span>{location.state.title}</span>;
}
}

export default function DetailWrapper(props) {
  const location = useLocation();
  const navigate = useNavigate();
  return <Detail {...props} location={location} navigate={navigate} />;
}