import React from 'react';
import { Avatar } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import {
  DetailCard, initials, personName, useAP,
} from './common';

const useStyles = makeStyles((theme) => ({
  person: { display: 'flex', alignItems: 'center', gap: theme.spacing(1.5) },
  avatar: { background: theme.palette.primary.main, color: theme.palette.primary.contrastText, fontSize: 14 },
  name: { fontWeight: 600, fontSize: 14 },
  muted: { fontSize: 13, opacity: 0.8 },
}));

export function RequesterCard({ request, fill = false }) {
  const classes = useStyles();
  const { formatMessage, formatDateTimeFromISO } = useAP();
  const name = personName(request.requestedBy);
  if (!name) return null;
  return (
    <DetailCard title={formatMessage('field.requestedBy')} fill={fill}>
      <div className={classes.person}>
        <Avatar className={classes.avatar}>{initials(name)}</Avatar>
        <div>
          <div className={classes.name}>{name}</div>
          {request.requestedBy?.username && name !== request.requestedBy.username && (
            <div className={classes.muted}>{request.requestedBy.username}</div>
          )}
          {!!request.requestedAt && <div className={classes.muted}>{formatDateTimeFromISO(request.requestedAt)}</div>}
        </div>
      </div>
    </DetailCard>
  );
}
