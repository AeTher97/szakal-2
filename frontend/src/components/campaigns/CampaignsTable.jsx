import React from 'react';
import {Link, Sheet, Table, Typography} from "@mui/joy";
import {formatLocalDate} from "../../utils/DateUtils";
import PropTypes from "prop-types";

const CampaignsTable = ({ campaigns,
                            editCampaign,
                            endCampaign
                        }) => {


    return (
        <Sheet sx={{
            width: '100%',
            borderRadius: 'sm',
            overflow: 'auto',
            display: "flex",
        }}>
            <Table
                variant={"outlined"}
                stickyHeader
                hoverRow
                sx={{
                    '--TableCell-headBackground': 'var(--joy-palette-background-level1)',
                    '--Table-headerUnderlineThickness': '1px',
                    '--TableRow-hoverBackground': 'var(--joy-palette-background-level1)',
                    '--TableCell-paddingY': '4px',
                    '--TableCell-paddingX': '8px',
                    '--TableCell-height': '0px'
                }}>
                <thead>
                <tr>
                    <th style={{padding: "12px 6px"}}>
                        <Typography>Nazwa</Typography>
                    </th>
                    <th style={{padding: "12px 6px"}}>
                        <Typography>Data rozpoczęcia</Typography>
                    </th>
                    <th style={{padding: "12px 6px"}}>
                        <Typography>Data zakończenia</Typography>
                    </th>
                    <th style={{padding: "12px 6px"}}>
                        <Typography>Akcje</Typography>
                    </th>
                </tr>
                </thead>
                <tbody>
                {campaigns?.map(campaign =>
                    <tr key={campaign.id}>
                        <td>{campaign.name}</td>
                        <td>{formatLocalDate(campaign.startDate)}</td>
                        <td>{formatLocalDate(campaign.endDate)}</td>
                        <td><Link onClick={() => editCampaign(campaign)}>Edytuj</Link>
                        {!campaign.endDate && <><span style={{marginRight: 5}}>,</span>
                        <Link style={{color: "red"}} onClick={() => endCampaign(campaign)}>Zakończ</Link></>}
                        </td>
                    </tr>
                )}
                </tbody>
            </Table>
        </Sheet>
    );
};

CampaignsTable.propTypes = {
    campaigns: PropTypes.array.isRequired,
    editCampaign: PropTypes.func.isRequired,
    endCampaign: PropTypes.func.isRequired
}

export default CampaignsTable;