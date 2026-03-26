import { useSearchParams } from "next/dist/client/components/navigation";
import styled from "styled-components";


const ErrorMessage = styled.p`
    color: red;
    font-size: calc(10px + 0.5vw);
    margin: 20px;
`;


export default function ErrorMessages() {
    const params = useSearchParams();
    return (
      <>
        {params.get("error") && <ErrorMessage>{params.get("error")}</ErrorMessage>}
      </>
    );
}