import styled from "styled-components";
import { MEDIA_QUERY_MOBILE } from "../../utils/css";

export default styled.div<{
  $isOpen?: boolean;
  $isRightSettingsOpen?: boolean;
}>`
  height: 100%;
  width: 100%;
  position: relative;
  overflow: hidden;

  .left-sidebar {
    background-color: white;
    ${MEDIA_QUERY_MOBILE} {
      position: absolute;
      top: 0;
      left: 0;
      width: 252px;
      height: 100%;
      transform: ${(props) => (props.$isOpen ? "translateX(0)" : "translateX(-100%)")};
      transition: transform 0.3s ease-in-out;
      box-shadow: 3px 1px 5px -3px gray;
      z-index: 1000;
    }
  }

  .main-content {
    ${MEDIA_QUERY_MOBILE} {
      width: 100%;
      padding: 0;
      position: static;
      z-index: 0;
      opacity: ${(props) =>
    props.$isOpen || props.$isRightSettingsOpen ? "0.5" : "1"};
      transition: opacity 0.3s ease-in-out;
    }
  }

  .right-sidebar {
    ${MEDIA_QUERY_MOBILE} {
      position: absolute;
      top: 0;
      right: 0;
      width: 242px;
      height: 100%;
      transform: ${(props) => (props.$isRightSettingsOpen ? "translateX(0)" : "translateX(100%)")};
      transition: transform 0.3s ease-in-out;
      box-shadow: 2px 4px 5px 3px gray;
      z-index: 1000;
      background: white;
      overflow: scroll;
    }
  }

  .form-filler {
    width: 70%;
    margin: 0 auto 0 auto;
  }
`;
