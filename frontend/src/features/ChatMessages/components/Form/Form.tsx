import {useForm} from 'react-hook-form';
import type {IMessageMutation} from '../../../../types';
import {Box, Button, TextField} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

interface Props {
     onSubmit: (data: IMessageMutation) => void;
     submitLoading: boolean;
}


const Form: React.FC<Props> = ({onSubmit, submitLoading}) => {

    const {register, handleSubmit, reset, formState: {errors}} = useForm<IMessageMutation>({
        defaultValues: {
            message: '',
            author: ''
        }
    });

    const onSubmitHandler = (data: IMessageMutation) => {
        onSubmit(data);
        reset();
    }

    return (
      <Box>
          <form onSubmit={handleSubmit(onSubmitHandler)}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1 }}>
                  <TextField
                       sx={{ flex: 1 }}
                  variant='outlined'
                  label="Message"
                  {...register('message', {
                      required: 'Это обязательное поле для заполнения!',
                      minLength: {
                          value: 3,
                          message: 'Должно быть не меньше 3 символов!'
                      },
                      setValueAs: (value: string) => value.trim() ?? ''
                  })}
                  error={!!errors.message}
                  helperText={errors.message?.message}
                  disabled={submitLoading}
              />

               <TextField
                   sx={{ flex: 1 }}
                  variant='outlined'
                  label="Author"
                  {...register('author', {
                      required: 'Это обязательное поле для заполнения!',
                      minLength: {
                          value: 3,
                          message: 'Должно быть не меньше 3 символов!'
                      },
                      setValueAs: (value: string) => value.trim() ?? ''
                  })}
                  error={!!errors.author}
                  helperText={errors.author?.message}
                  disabled={submitLoading}
              />

              <Button
                  sx={{ height: 56 }}
                  type='submit'
                  variant='contained'
                  endIcon={ <SendIcon /> }
                  loading={submitLoading}
                  loadingPosition='center'
              >
                  Send
              </Button>
              </Box>
          </form>
      </Box>
    );
};

export default Form;