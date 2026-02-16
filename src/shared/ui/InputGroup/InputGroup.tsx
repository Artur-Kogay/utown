import { Input, InputGroup as ChakraInputGroup, InputLeftElement, type InputProps, Stack } from "@chakra-ui/react";
import styles from "./InputGroup.module.scss";
import { type FC } from "react";

interface Props extends InputProps {
  img: string;
}

const InputGroup: FC<Props> = (({ img, ...props }) => {
  return (
    <Stack>
      <ChakraInputGroup >
        <InputLeftElement className={styles.left} pointerEvents="none">
            <img src={img} alt="icon" />
        </InputLeftElement>
        <Input
          className={styles.input}
          pl="12"
          {...props}
          size={'lg'}
        />
      </ChakraInputGroup>
    </Stack>
  );
});

export default InputGroup;

