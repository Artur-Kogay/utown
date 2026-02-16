import { AdminBaseButton, UploadIcon } from '@/shared'
import styles from './AddNewEstablishmentForm.module.scss'
import { FormControl, FormLabel, Input, Textarea } from '@chakra-ui/react'
import { useCallback, useEffect, useState } from 'react'

const AddNewEstablishmentForm = () => {
const [selectedFile, setSelectedFile] = useState(null);

    const handleFileChange = useCallback((event) => {
        if (event.target.files && event.target.files.length > 0) {
            setSelectedFile(event.target.files[0]);
        } else {
            setSelectedFile(null);
        }
    }, []);

  useEffect(() => {
      console.log(selectedFile);
      
  }, [selectedFile])

  return (
    <div className={styles.add__establishment}>
      <form className={styles.add__establishment_form}>
        <div className={styles.add__establishment_content}>
          <div className={styles.upload__photo}>
            <label>
              <span><UploadIcon /></span>
              <Input onChange={handleFileChange} type='file' accept='images/*'/>
            </label>  
          </div>
          <FormControl>
            <FormLabel>Test</FormLabel>
            <Input placeholder='Enter name' />
          </FormControl>
          <FormControl>
            <FormLabel>Description</FormLabel>
            <Textarea className={styles.textarea} placeholder='Enter description' />
          </FormControl>
          <FormControl>
            <FormLabel>Category</FormLabel>
            <Input placeholder='Enter category' />
          </FormControl>
          <FormControl>
            <FormLabel>Delivery time</FormLabel>
            <Input placeholder='Enter delivery time' />
          </FormControl>
          <FormControl>
            <FormLabel>Facilities</FormLabel>
            <Input placeholder='Enter facilities' />
          </FormControl>
          <FormControl>
            <FormLabel>Minimum order</FormLabel>
            <Input placeholder='Enter minimum order' />
          </FormControl>
          <FormControl>
            <FormLabel>Phone number</FormLabel>
            <Input placeholder='Enter your phone number' />
          </FormControl>
          <div className={styles.form_address}>
            <h2>Address</h2>
            <div>
            <FormControl>
              <FormLabel>State</FormLabel>
              <Input placeholder='Enter state' />
            </FormControl>
            <FormControl>
              <FormLabel>City</FormLabel>
              <Input placeholder='Enter city' />
            </FormControl>
            <FormControl>
              <FormLabel>Street</FormLabel>
              <Input placeholder='Enter street' />
            </FormControl>
            <FormControl>
              <FormLabel>Area</FormLabel>
              <Input placeholder='Enter area' />
            </FormControl>
            <FormControl>
              <FormLabel>City</FormLabel>
              <Input placeholder='Enter city' />
            </FormControl>
            <FormControl>
              <FormLabel>Full address</FormLabel>
              <Input placeholder='Enter full address' />
            </FormControl>
            <FormControl>
              <FormLabel>Latitude</FormLabel>
              <Input placeholder='Enter latitude' />
            </FormControl>
            <FormControl>
              <FormLabel>Longitude</FormLabel>
              <Input placeholder='Enter longitude' />
            </FormControl>
            <FormControl>
              <FormLabel>Intercome code</FormLabel>
              <Input placeholder='Enter intercome code' />
            </FormControl>
            <FormControl>
              <FormLabel>Type address</FormLabel>
              <Input placeholder='Type address' />
            </FormControl>
            <FormControl>
              <FormLabel>Post code</FormLabel>
              <Input placeholder='Post code' />
            </FormControl>
            <FormControl>
              <FormLabel>Id</FormLabel>
              <Input placeholder='Enter id' />
            </FormControl>
            <FormControl>
              <FormLabel>Details</FormLabel>
              <Textarea className={styles.textarea} placeholder='Enter details'/>
            </FormControl>
            </div>
          </div>
        </div>

        <div className={styles.btns}>
          <AdminBaseButton className={styles.btn} isBlackTheme={false}>Cancel</AdminBaseButton>
          <AdminBaseButton className={styles.btn} isBlackTheme={true}>Add</AdminBaseButton>
        </div>
      </form>
    </div>
  )
}

export default AddNewEstablishmentForm