import {isValidName} from "../../../services/commonHandlers.ts";
import {TextInput} from "@gravity-ui/uikit";
import {useDispatch, useSelector} from "react-redux";
import {changeName, RootState} from "../../../services/store.ts";

export function NameInput() {
    const dispatch = useDispatch();
    const name = useSelector((state: RootState) => state.form.name);

    const handleChangeName = (value: string) => {
        const normalized = value.replace(/ {2,}/g, ' ');
        if (isValidName(normalized)) {
            dispatch(changeName(normalized));
        }
    }

    return (
        <TextInput label={'Имя:'}
                   placeholder={'Иванов Иван'}
                   size={'xl'}
                   hasClear={true}
                   value={name}
                   note={'*Только русские и английские буквы, пробел и дефис'}
                   onChange={e => handleChangeName(e.target.value)}
                   onBlur={e => handleChangeName(e.target.value)}/>
    )
}
