import React, {useEffect, useState} from 'react';
import {DialogTitle, FormControl, FormLabel, Modal, ModalDialog, Stack, Typography} from "@mui/joy";
import Button from "@mui/joy/Button";
import {InputWithLimit, TextAreaWithLimit} from "../misc/InputWithLimit";
import PropTypes from "prop-types";
import {UseFieldValidation} from "../../utils/UseFieldValidation";
import {UseFormValidation} from "../../utils/UseFormValidation";
import {useSelector} from "react-redux";

const EndCampaignDialog = ({open,
                            close,
                            endCampaign,
                            editedCampaign,
                                 }) => {

    const {theme} = useSelector(state => state.theme);
    const name = UseFieldValidation("", 255, (value) => {
        return value === editedCampaign?.name});
    const isFormValid = UseFormValidation([name]);

    const clear = () => {
        name.reset();
    }

    return (
        <Modal open={open}>
            <ModalDialog>
                <DialogTitle>Kończenie Akcji</DialogTitle>
                <form
                    onSubmit={(event) => {
                        event.preventDefault();
                        endCampaign(editedCampaign.id)
                        close();
                    }}>
                    <Stack spacing={2}>
                        <FormControl required>
                            <Typography>Wpisz nazwę akcji ({editedCampaign?.name})</Typography>
                            <InputWithLimit autoFocus required
                                            style={{colorScheme: theme}}
                                            value={name.value}
                                            limit={name.limit}
                                            onChange={name.handleChange}/>
                        </FormControl>
                        <Button type="submit" color={"danger"} disabled={!isFormValid}>Zakończ</Button>
                        <Button color={"neutral"} onClick={() => {
                            clear();
                            close()
                        }}>Anuluj</Button>
                    </Stack>
                </form>
            </ModalDialog>
        </Modal>
    );
};

EndCampaignDialog.propTypes = {
    open: PropTypes.bool.isRequired,
    close: PropTypes.func.isRequired,
    editedCampaign: PropTypes.object,
};

export default EndCampaignDialog;