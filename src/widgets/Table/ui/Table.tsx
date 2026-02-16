import styles from './Table.module.scss'
import { Box, Table as ChakraTable, Checkbox, Tbody, Td, Th, Thead, Tr } from '@chakra-ui/react'
import { DropDownArrow, EyeIcon } from '@/shared'
import { type FC } from 'react'

interface Props {
    columns: [{key: string, label: string}],
    data: [{key: string, label: string}]
}

const Table: FC<Props> = ({ columns, data }) => {

    return (
                <Box overflowX={'scroll'}>
            <ChakraTable className={styles.table} variant={'unstyled'}>
                <Thead className={styles.table_header}>
                    <Tr>
                        <Th><Checkbox /></Th>
                            {
                                columns.length && columns.map((item) => (
                                    <Th key={item.key}>
                                        <div>
                                            {item.label}<DropDownArrow />
                                        </div></Th>
                                ))
                            }
                        <Th></Th>
                    </Tr>
                </Thead>
                <Tbody className={styles.table_body}>
                    {
                        data.length ? data.map((item) => (
                            <Tr>
                                <Td><Checkbox /></Td>
                                <Td>{item.label}</Td>
                                <Td><button><EyeIcon /></button></Td>
                            </Tr>
                        )) : <h2>No data</h2>
                    }
                </Tbody>
            </ChakraTable>
        </Box>
    )
}

export default Table