import {TextInput} from "@gravity-ui/uikit";
import {useDispatch, useSelector} from "react-redux";
import {changeAge, changeIsAgeWrong, RootState} from "../../../services/store.ts";

export function AgeInput() {
    const dispatch = useDispatch();
    const age = useSelector((state: RootState) => state.form.age);
    const isAgeWrong = useSelector((state: RootState) => state.form.isAgeWrong);

    const handleChangeAge = (value: string) => {
        // пусто или целое число без ведущего нуля
        if (!/^([1-9]\d{0,2})?$/.test(value) || Number(value) > 122) {
            return;
        }
        dispatch(changeAge(value));
        dispatch(changeIsAgeWrong(value !== '' && Number(value) < 18));
    }

    return (
        <TextInput label={'Возраст:'}
                   placeholder={'20'}
                   size={'xl'}
                   hasClear={true}
                   value={age}
                   error={isAgeWrong}
                   errorMessage={'Только числа от 18 до 122'}
                   onChange={e => {
                       handleChangeAge(e.target.value);
                   }}
                   onBlur={(e) => {
                       parseInt(e.target.value) < 18
                           ? dispatch(changeIsAgeWrong(true))
                           : dispatch(changeIsAgeWrong(false));
                   }}/>
    )
}
