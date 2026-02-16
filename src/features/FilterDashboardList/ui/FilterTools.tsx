import { DropDownArrow, InputGroup, loop } from '@/shared'
import styles from './FilterTools.module.scss'
import { Select } from '@chakra-ui/react'

const FilterTools = () => {
    return (
        <>
            <div className={styles.toolbar_tools}>
                <InputGroup img={loop} placeholder='Search' />
                <div className={styles.toolbar_selects}>
                    <Select className={styles.select} placeholder='Filter' icon={<DropDownArrow />}>
                        <option>ok</option>
                    </Select>
                    <Select className={styles.select} placeholder='Choose action' icon={<DropDownArrow boxSize={6}/>}>
                        <option>ok</option>
                    </Select>
                </div>
            </div>

            <div className={styles.btn}>
                <button>Apply</button>
            </div>
        </>
    )
}

export default FilterTools